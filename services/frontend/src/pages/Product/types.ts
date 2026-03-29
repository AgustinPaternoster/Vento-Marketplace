export interface RawProduct {
  id: string;
  userId?: string;
  user_id?: string;
  title: string;
  description: string;
  price: string | number;
  state: string;
  createdAt?: string;
  created_at?: string;
  latitude?: number;
  longitude?: number;
  categoryId?: number;
  categorie_id?: number;
  categoryName?: string;
  photos?: { path: string; position: number }[];
}

export interface RawUser {
  id: string;
  name: string;
  email?: string;
  created_at?: string;
  createdAt?: string;
}

export interface ProductDetail {
  id: string;
  title: string;
  description: string;
  priceFormatted: string;
  category: {
    id: number;
    name: string;
  };
  location: {
    lat: number;
    lng: number;
  };
  hasExactLocation: boolean;
  images: string[];
  seller: {
    id: string;
    name: string;
    memberSince: string;
  };
  createdAtFormatted: string;
}
