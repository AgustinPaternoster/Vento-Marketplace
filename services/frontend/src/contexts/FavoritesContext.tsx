import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router';
import httpClient from '../utils/httpClient';
import { useAuth } from './AuthContext';
import { usePendingAction } from '../hooks/usePendingAction';
import type { Product } from '../types/searchTypes';

interface FavoritesContextType {
  favoriteIds: Set<string>;
  isWishlistLoading: boolean;
  toggleFavorite: (product: Product) => Promise<void>;
  isFavorite: (productId: string) => boolean;
  refreshWishlist: () => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const [isInitialFetchDone, setIsInitialFetchDone] = useState(false);
  const { user, isAuthenticated } = useAuth();
  const { setPendingAction, getPendingAction, clearPendingAction } = usePendingAction();
  const navigate = useNavigate();
  const location = useLocation();

  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setFavoriteIds(new Set());
      setIsInitialFetchDone(false);
      return;
    }

    setIsWishlistLoading(true);
    try {
      const response = await httpClient.get('/catalog/wishlist');
      const wishlist: Product[] = response.data.data ?? [];
      const ids = new Set(wishlist.map((p) => p.id));
      setFavoriteIds(ids);
      setIsInitialFetchDone(true);
    } catch (error) {
      console.error('Failed to fetch wishlist:', error);
    } finally {
      setIsWishlistLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  useEffect(() => {
    const handlePendingAction = async () => {
      if (isAuthenticated && user && isInitialFetchDone) {
        const pendingAction = getPendingAction();

        if (pendingAction?.type === 'TOGGLE_FAVORITE' && pendingAction.payload) {
          const productId = pendingAction.payload;
          const ownerId = pendingAction.ownerId;

          if (ownerId && String(user.id) === String(ownerId)) {
            clearPendingAction();
            return;
          }

          try {
            await httpClient.post('/catalog/wishlist', { listingId: productId });
            setFavoriteIds((prev) => new Set(prev).add(productId));
          } catch (error) {
            console.error('Failed to execute pending favorite action:', error);
          }
          clearPendingAction();
        }
      }
    };

    handlePendingAction();
  }, [isAuthenticated, user, isInitialFetchDone, getPendingAction, clearPendingAction]);

  const toggleFavorite = async (product: Product) => {
    const productId = product.id;
    const ownerId = product.userId;

    if (isAuthenticated && user && ownerId && user.id === ownerId) {
      return;
    }

    if (!isAuthenticated) {
      setPendingAction({
        type: 'TOGGLE_FAVORITE',
        payload: productId,
        ownerId: ownerId,
        redirectTo: location.pathname + location.search,
      });
      navigate('/login');
      return;
    }

    const isFav = favoriteIds.has(productId);

    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (isFav) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });

    try {
      if (isFav) {
        await httpClient.delete(`/catalog/wishlist/${productId}`);
      } else {
        await httpClient.post('/catalog/wishlist', { listingId: productId });
      }
    } catch (error) {
      console.error('Failed to toggle favorite:', error);
      // Revert on error
      setFavoriteIds((prev) => {
        const next = new Set(prev);
        if (isFav) {
          next.add(productId);
        } else {
          next.delete(productId);
        }
        return next;
      });
    }
  };

  const isFavorite = useCallback((productId: string) => favoriteIds.has(productId), [favoriteIds]);

  return (
    <FavoritesContext.Provider
      value={{
        favoriteIds,
        isWishlistLoading,
        toggleFavorite,
        isFavorite,
        refreshWishlist: fetchWishlist,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};
