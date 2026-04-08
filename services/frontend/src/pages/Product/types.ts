export interface RawProduct {
  id: string;
  userId?: string;
  user_id?: string;
  title: string;
  description: string;
  price: string | number;
  state: string;
  reviewAvg?: number;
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
  state: string;
  reviewAvg: number;
  seller: {
    id: string;
    name: string;
    memberSince: string;
  };
  createdAtFormatted: string;
}

// Component Props Interfaces
export interface ProductGalleryProps {
  images: string[];
  title: string;
}

export interface ProductDescriptionProps {
  description: string;
}

export interface ProductLocationProps {
  latitude: number;
  longitude: number;
  hasExactLocation: boolean;
}

export interface ProductSidebarInfoProps {
  title: string;
  priceFormatted: string;
  categoryName?: string;
}

export interface ProductActionButtonsProps {
  product: ProductDetail;
  onBuy?: () => void;
  onOffer: () => void;
  onReserve: () => void;
  onContact: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  isCreatingChat: boolean;
  isOwner?: boolean;
  favoritesCount?: number;
}

export interface SellerPreviewProps {
  id: string;
  name: string;
  memberSince: string;
}
