import { useMemo, useEffect, useState } from 'react';
import { useFavorites } from '../contexts/FavoritesContext';
import type { Product } from '../types/searchTypes';

/**
 * Manages initial product display from loader while syncing with global favorites context.
 * Prevents race condition where products disappear during context hydration.
 *
 * Strategy:
 * 1. Immediately display products from loader
 * 2. Set a small delay to allow FavoritesContext to hydrate from API
 * 3. Once contextReady, filter products by global favoriteIds
 * 4. This ensures loader data is never wiped out during context sync
 */
export const useSyncedFavorites = (initialProducts: Product[]) => {
  const { favoriteIds } = useFavorites();
  const [contextReady, setContextReady] = useState(false);

  // Small delay to ensure FavoritesContext has synced favoriteIds from API
  useEffect(() => {
    const timer = setTimeout(() => {
      setContextReady(true);
    }, 150);

    return () => clearTimeout(timer);
  }, []);

  // Display logic: show all products initially, then filter after context sync
  const displayedFavorites = useMemo(() => {
    // Before context is ready, show all products from loader
    if (!contextReady) {
      return initialProducts;
    }

    // If no favorites have been loaded yet, show all
    if (favoriteIds.size === 0) {
      return initialProducts;
    }

    // After context is ready, filter by global favoriteIds
    return initialProducts.filter((p) => favoriteIds.has(p.id));
  }, [initialProducts, favoriteIds, contextReady]);

  return displayedFavorites;
};
