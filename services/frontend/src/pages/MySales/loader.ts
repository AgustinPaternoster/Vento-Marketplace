import httpClient from '../../utils/httpClient';
import type { Product } from '../../types/searchTypes';
import { enrichProductsWithCity } from '../../utils/productLocation';

export const mySalesLoader = async () => {
  try {
    const response = await httpClient.get('/catalog/listings/mine/sold');
    const products = (response.data.data ?? []) as Product[];
    return await enrichProductsWithCity(products);
  } catch (error: unknown) {
    if (
      error &&
      typeof error === 'object' &&
      'response' in error &&
      (error as { response: { status: number } }).response?.status === 401
    ) {
      return [];
    }
    console.error('Failed to fetch my sales:', error);
    return [];
  }
};
