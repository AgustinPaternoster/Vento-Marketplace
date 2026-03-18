import { redirect } from "react-router";
import httpClient from "../utils/httpClient";
import { formatProductPageData, type RawProduct, type RawUser } from "./productUtils";

export const productLoader = async () => {
  try {
    const productResponse = await httpClient.get("/catalog/listings/random");
    const product: RawProduct = productResponse.data.data;

    if (!product || !product.id) {
      return redirect("/404");
    }

    if (!product.photos || product.photos.length === 0) {
      console.warn(`Product ${product.id} has no photos, redirecting.`);
      return redirect("/404");
    }

    const userResponse = await httpClient.get(`/auth/users/${product.userId}`);
    const user: RawUser = userResponse.data.data;

    if (!user) {
      console.warn(`User ${product.userId} not found for product ${product.id}, redirecting.`);
      return redirect("/404");
    }

    return formatProductPageData(product, user);

  } catch (error) {
    console.error("Failed to load product page data:", error);
    return redirect("/404");
  }
};
