import { redirect } from 'react-router';
import httpClient from '../../utils/httpClient';
import type { Product } from '../../types/searchTypes';

export const favoritesLoader = async () => {
  try {
    const response = await httpClient.get('/catalog/wishlist');
    return response.data.data as Product[];
  } catch (error: unknown) {
    if (
      error &&
      typeof error === 'object' &&
      'response' in error &&
      (error as { response: { status: number } }).response?.status === 401
    ) {
      return redirect('/login');
    }
    console.error('Failed to fetch favorites:', error);
    return [];
  }
};
