export type SearchParams = {
  categoryId?: string;
  minPrice?: string;
  maxPrice?: string;
  timeFilter?: 'today' | 'lastWeek' | 'lastMonth';
  keywords?: string;
  radius?: string;
  lat?: string;
  lng?: string;
  orderBy?: 'price_low_to_high' | 'price_high_to_low' | 'newest' | 'closest';
  page?: string;
};

export type SearchLoaderData = {
  products: Product[];
  totalItems: number;
  currentPage: number;
  filters: SearchParams;
};

export type Product = {
  id: string;
  userId: string;
  title: string;
  description: string;
  price: string;
  state: 'pending' | 'active' | 'sold' | 'inactive';
  createdAt: string;
  latitude: number;
  longitude: number;
  city?: string;
  categoryId?: number;
  categoryName?: string;
  wishlist: boolean;
  reviewAvg: number;
  photos: ProductPhoto[] | null;
};

export type ProductPhoto = {
  photoId?: number;
  path: string;
  position: number;
};

export type CategoryTree = {
  id: number;
  name: string;
  count: number;
  path: string;
  subcategories: CategoryTree[];
};
