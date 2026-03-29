import placeholderProductImage from "/placeholder-product.webp";
import { formatCurrency } from "../../utils/formatCurrency";
import type { ProductDetail, RawProduct, RawUser } from "./types";

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
};

export const formatProductPageData = (product: RawProduct, user: RawUser): ProductDetail => {
  const baseUrl = (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, "");

  const images = (product.photos ?? [])
    .sort((a, b) => a.position - b.position)
    .map((photo) => `${baseUrl}/media/${photo.path}`);

  const userDate = user.created_at || user.createdAt || new Date().toISOString();
  const productDate = product.createdAt || product.created_at || new Date().toISOString();
  const finalCategoryId = product.categoryId || product.categorie_id || 0;
  const hasExactLocation = typeof product.latitude === "number" && typeof product.longitude === "number";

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
    hasExactLocation,
    images: images.length > 0 ? images : [placeholderProductImage],
    seller: {
      id: user.id,
      name: user.name || "Usuario",
      memberSince: `Miembro desde ${new Date(userDate).getFullYear()}`,
    },
    createdAtFormatted: formatDate(productDate),
  };
};
