import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router';
import httpClient from '../utils/httpClient';
import { useAuth } from './AuthContext';
import { usePendingAction } from '../hooks/usePendingAction';
import type { Product } from '../types/searchTypes';

interface FavoritesContextType {
  favoriteIds: Set<string>;
  isWishlistLoading: boolean;
  toggleFavorite: (productId: string) => Promise<void>;
  isFavorite: (productId: string) => boolean;
  refreshWishlist: () => Promise<void>;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [isWishlistLoading, setIsWishlistLoading] = useState(false);
  const { isAuthenticated } = useAuth();
  const { setPendingAction, getPendingAction, clearPendingAction } = usePendingAction();
  const navigate = useNavigate();
  const location = useLocation();
  const isInitialFetchDone = useRef(false);

  const fetchWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setFavoriteIds(new Set());
      isInitialFetchDone.current = false;
      return;
    }

    setIsWishlistLoading(true);
    try {
      const response = await httpClient.get('/catalog/wishlist');
      const wishlist: Product[] = response.data.data ?? [];
      const ids = new Set(wishlist.map((p) => p.id));
      setFavoriteIds(ids);
      isInitialFetchDone.current = true;
    } catch (error) {
      console.error('Failed to fetch wishlist:', error);
    } finally {
      setIsWishlistLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    const handlePendingAction = async () => {
      if (isAuthenticated && isInitialFetchDone.current) {
        const pendingAction = getPendingAction();
        if (pendingAction?.type === 'TOGGLE_FAVORITE' && pendingAction.payload) {
          const productId = pendingAction.payload;
          
          // Only add if it's not already in favorites to avoid duplicates/errors
          if (!favoriteIds.has(productId)) {
            try {
              await httpClient.post('/catalog/wishlist', { listingId: productId });
              setFavoriteIds((prev) => new Set(prev).add(productId));
            } catch (error) {
              console.error('Failed to execute pending favorite action:', error);
            }
          }
          clearPendingAction();
        }
      }
    };

    handlePendingAction();
  }, [isAuthenticated, favoriteIds, getPendingAction, clearPendingAction]);

  useEffect(() => {
    fetchWishlist();
  }, [fetchWishlist]);

  const toggleFavorite = async (productId: string) => {
    if (!isAuthenticated) {
      setPendingAction({
        type: 'TOGGLE_FAVORITE',
        payload: productId,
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
