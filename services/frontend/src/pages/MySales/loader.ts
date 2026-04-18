import httpClient from '../../utils/httpClient';
import type { Product } from '../../types/searchTypes';
import { enrichProductsWithCity } from '../../utils/productLocation';
import { canRequestAuthMe } from '../../utils/authHint';

type SalesListingRow = Partial<Product> & {
  listingId?: string;
  sellerId?: string;
  listinPrice?: number;
  transactionPrice?: number;
  listingDate?: string;
  transactionDate?: string;
};

const toProductState = (value: unknown): Product['state'] => {
  const state = String(value ?? '').toLowerCase();
  if (state === 'pending' || state === 'reserved' || state === 'sold' || state === 'cancelled' || state === 'active' || state === 'inactive') {
    return state;
  }
  return 'sold';
};

const toNumeric = (value: unknown, fallback = 0): number => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

const normalizeSalesRows = (rows: SalesListingRow[], ownerId: string): Product[] => {
  return rows.reduce<Product[]>((acc, row) => {
      const id = String(row.id ?? row.listingId ?? '');
      if (!id) {
        return acc;
      }

      acc.push({
        id,
        userId: String(row.userId ?? row.sellerId ?? ownerId),
        title: String(row.title ?? 'Producto vendido'),
        description: String(row.description ?? ''),
        // For sales, keep card price aligned with the listing marked price.
        price: String(row.listinPrice ?? row.price ?? row.transactionPrice ?? 0),
        state: toProductState(row.state),
        createdAt: String(row.transactionDate ?? row.listingDate ?? row.createdAt ?? new Date().toISOString()),
        latitude: toNumeric(row.latitude),
        longitude: toNumeric(row.longitude),
        city: row.city,
        categoryId: row.categoryId,
        categoryName: row.categoryName,
        wishlist: Boolean(row.wishlist),
        reviewAvg: toNumeric(row.reviewAvg),
        favoritesCount: row.favoritesCount,
        photos: Array.isArray(row.photos) ? row.photos : null,
      });

      return acc;
    }, []);
};

export const mySalesLoader = async () => {
  try {
    const ownerId = canRequestAuthMe()
      ? String((await httpClient.get('/auth/me').catch(() => ({ data: { data: null } }))).data?.data?.id ?? '')
      : '';

    const soldResponse = await httpClient.get('/catalog/listings/mine/sold');
    const soldRows = (soldResponse.data.data ?? []) as SalesListingRow[];
    const soldProducts = normalizeSalesRows(soldRows, ownerId);

    if (soldProducts.length > 0) {
      return await enrichProductsWithCity(soldProducts);
    }

    // Fallback: some environments do not hydrate /mine/sold immediately after transaction.
    const mineResponse = await httpClient.get('/catalog/listings/mine');
    const allProducts = (mineResponse.data.data ?? []) as Product[];
    const filteredSoldProducts = allProducts.filter((product) => product.state === 'sold');
    return await enrichProductsWithCity(filteredSoldProducts);
  } catch (error: unknown) {
    if (
      error &&
      typeof error === 'object' &&
      'response' in error &&
      (error as { response: { status: number } }).response?.status !== 401
    ) {
      try {
        const ownerId = canRequestAuthMe()
          ? String((await httpClient.get('/auth/me').catch(() => ({ data: { data: null } }))).data?.data?.id ?? '')
          : '';

        const soldResponse = await httpClient.get('/catalog/listings/mine/sold');
        const soldRows = (soldResponse.data.data ?? []) as SalesListingRow[];
        const soldProducts = normalizeSalesRows(soldRows, ownerId);

        if (soldProducts.length > 0) {
          return await enrichProductsWithCity(soldProducts);
        }

        const mineResponse = await httpClient.get('/catalog/listings/mine');
        const allProducts = (mineResponse.data.data ?? []) as Product[];
        const filteredSoldProducts = allProducts.filter((product) => product.state === 'sold');
        return await enrichProductsWithCity(filteredSoldProducts);
      } catch {
        // Continue to shared error handling below.
      }
    }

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
