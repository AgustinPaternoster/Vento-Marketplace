import { redirect, type LoaderFunctionArgs } from "react-router";
import httpClient from "../../utils/httpClient";
import type { RawProduct, RawUser } from "./types";
import { formatProductPageData } from "./utils";

export const productLoader = async ({ params }: LoaderFunctionArgs) => {
  try {
    const { id } = params;

    if (!id) {
      console.warn("No product ID provided");
      return redirect("/404");
    }

    const listingResponse = await httpClient.get(`/catalog/listings/${id}`);
    const product: RawProduct = listingResponse.data.data;

    if (!product || !product.id) {
      console.warn(`Product ${id} not found in database.`);
      return redirect("/404");
    }

    const userId = product.userId || product.user_id;

    if (!userId) {
      console.warn(`Product ${product.id} has no assigned user.`);
      return redirect("/404");
    }

    const userResponse = await httpClient.get(`/auth/user/${userId}`);
    const user: RawUser = userResponse.data.user || userResponse.data.data || userResponse.data;

    if (!user) {
      console.warn(`User ${userId} not found for product ${product.id}, redirecting.`);
      return redirect("/404");
    }

    return formatProductPageData(product, user);
  } catch (error) {
    console.error("Failed to load product page data:", error);
    return redirect("/404");
  }
};
