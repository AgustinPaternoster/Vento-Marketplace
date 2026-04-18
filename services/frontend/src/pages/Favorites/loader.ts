import httpClient from '../../utils/httpClient';
import type { Product } from '../../types/searchTypes';
import { enrichProductsForCard } from '../../utils/productCardEnrichment';

export const favoritesLoader = async () => {
  try {
    const response = await httpClient.get('/catalog/wishlist');
    const products = (response.data.data ?? []) as Product[];
    return await enrichProductsForCard(products);
  } catch (error: unknown) {
    if (
      error &&
      typeof error === 'object' &&
      'response' in error &&
      (error as { response: { status: number } }).response?.status === 401
    ) {
      // Return empty array and let ProtectedLayout handle the redirect to /login
      // This ensures usePendingAction is used correctly in the UI layer
      return [];
    }
    console.error('Failed to fetch favorites:', error);
    return [];
  }
};
