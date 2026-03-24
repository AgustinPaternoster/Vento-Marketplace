import placeholderProductImage from "/placeholder-product.webp"
export interface RawProduct {
  id: string;
  userId: string;
  title: string;
  description: string;
  price: string | number;
  state: string;
  createdAt: string;
  latitude: number;
  longitude: number;
  categoryId: number;
  categoryName: string;
  photos?: { path: string; position: number }[];
}

export interface RawUser {
  id: string;
  name: string;
  email: string;
  created_at: string;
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

const formatCurrency = (amount: string | number) => {
  return new Intl.NumberFormat("es-ES", {
    style: "currency",
    currency: "EUR",
  }).format(Number(amount));
};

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
  const baseUrl = import.meta.env.VITE_API_URL ?? "/api";
  
  const images = (product.photos ?? [])
    .sort((a, b) => a.position - b.position)
    .map((photo) => `${baseUrl}/media/${photo.path}`);

  return {
    id: product.id,
    title: product.title,
    description: product.description,
    priceFormatted: formatCurrency(product.price),
    category: {
      id: product.categoryId,
      name: product.categoryName,
    },
    location: {
      lat: product.latitude,
      lng: product.longitude,
    },
    images: images.length > 0 ? images : [placeholderProductImage],
    seller: {
      id: user.id,
      name: user.name,
      memberSince: `Miembro desde ${new Date(user.created_at).getFullYear()}`,
    },
    createdAtFormatted: formatDate(product.createdAt),
  };
};
