import httpClient from "../utils/httpClient";

export const homeLoader = async () => {
  try {
    const response = await httpClient.get("/catalog/categories");
    return response.data.data ?? [];
  } catch (error) {
    console.error("Failed to load categories:", error);
    return [];
  }
};
