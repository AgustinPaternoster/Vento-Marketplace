import placeholderProductImage from "/placeholder-product.webp"
export interface RawListing {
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
  listing: RawListing,
  user: RawUser
): ProductDetail => {
  const baseUrl = import.meta.env.VITE_API_URL ?? "/api";
  
  const images = (listing.photos ?? [])
    .sort((a, b) => a.position - b.position)
    .map((photo) => `${baseUrl}/media/${photo.path}`);

  return {
    id: listing.id,
    title: listing.title,
    description: listing.description,
    priceFormatted: formatCurrency(listing.price),
    category: {
      id: listing.categoryId,
      name: listing.categoryName,
    },
    location: {
      lat: listing.latitude,
      lng: listing.longitude,
    },
    images: images.length > 0 ? images : [placeholderProductImage],
    seller: {
      id: user.id,
      name: user.name,
      memberSince: `Miembro desde ${new Date(user.created_at).getFullYear()}`,
    },
    createdAtFormatted: formatDate(listing.createdAt),
  };
};
