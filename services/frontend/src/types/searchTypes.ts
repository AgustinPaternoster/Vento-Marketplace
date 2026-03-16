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
  listings: Listing[];
  totalItems: number;
  currentPage: number;
  filters: SearchParams;
};

export type Listing = {
  id: string;
  userId: string;
  title: string;
  description: string;
  price: string;
  state: 'pending' | 'active' | 'sold' | 'inactive';
  createdAt: string;
  latitude: number;
  longitude: number;
  categoryId?: number;
  categoryName?: string;
  photos: ListingPhoto[] | null;
};

export type ListingPhoto = {
  id?: number;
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
