import placeholderProductImage from "/placeholder-product.webp"
import { formatCurrency } from "../utils/formatCurrency";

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
  images: string[];
  seller: {
    id: string;
    name: string;
    memberSince: string;
  };
  createdAtFormatted: string;
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};

export const formatProductPageData = (
  product: RawProduct,
  user: RawUser
): ProductDetail => {
  const baseUrl = (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, "");
  
  const images = (product.photos ?? [])
    .sort((a, b) => a.position - b.position)
    .map((photo) => `${baseUrl}/media/${photo.path}`);

  // Normalizamos las fechas y los IDs independientemente de cómo vengan
  const userDate = user.created_at || user.createdAt || new Date().toISOString();
  const productDate = product.createdAt || product.created_at || new Date().toISOString();
  const finalCategoryId = product.categoryId || product.categorie_id || 0;

  return {
    id: product.id,
    title: product.title,
    description: product.description,
    priceFormatted: formatCurrency(product.price),
    category: {
      id: finalCategoryId,
      name: product.categoryName || "Otros",
    },
    location: {
      lat: product.latitude ?? 41.3851,
      lng: product.longitude ?? 2.1734,
    },
    images: images.length > 0 ? images : [placeholderProductImage],
    seller: {
      id: user.id,
      name: user.name || "Usuario",
      memberSince: `Miembro desde ${new Date(userDate).getFullYear()}`,
    },
    createdAtFormatted: formatDate(productDate),
  };
};