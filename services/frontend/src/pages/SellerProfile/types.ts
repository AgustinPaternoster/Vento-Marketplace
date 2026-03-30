import type { Product } from '../../types/searchTypes';

export interface SellerInfo {
  id: string;
  name: string;
  location: string;
  memberSince: string;
}

export interface SellerProfileLoaderData {
  seller: SellerInfo;
  products: Product[];
}
