import httpClient from "../../utils/httpClient";
import type { Category, CategoryUI } from "../../types/categoryTypes";
import { CATEGORY_UI_CONFIG, DEFAULT_CATEGORY_CONFIG } from "./utils";

export const homeLoader = async (): Promise<CategoryUI[]> => {
  try {
    const response = await httpClient.get("/catalog/categories");
    const categories: Category[] = response.data.data ?? [];

    return categories.map((cat) => {
      const config = CATEGORY_UI_CONFIG[cat.name.toLowerCase()] || DEFAULT_CATEGORY_CONFIG;

      return {
        ...cat,
        url: config.image,
        altText: config.alt, // Sobrescribimos el altText con el de nuestra configuración
      };
    });
  } catch (error) {
    console.error("Failed to load categories:", error);
    return [];
  }
};
