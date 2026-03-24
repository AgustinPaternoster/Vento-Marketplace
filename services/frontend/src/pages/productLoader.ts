import { redirect, type LoaderFunctionArgs } from "react-router";
import httpClient from "../utils/httpClient";
import {
  formatProductPageData,
  type RawListing,
  type RawUser,
} from "./productUtils";


export const productLoader = async ({ params }: LoaderFunctionArgs) => {
  try {

    const { id } = params;

    if (!id) {
      console.warn("No product ID provided");
      return redirect("/404");
    }

    const listingResponse = await httpClient.get(`/catalog/listings/${id}`);
    const rawListing = listingResponse.data.data;

    if (!rawListing || !rawListing.id) {
      return redirect("/");
    }

    // Map snake_case from backend to camelCase
    const listing: RawListing = {
      ...rawListing,
      userId: rawListing.user_id || rawListing.userId,
      categoryId: rawListing.categorie_id || rawListing.categoryId,
      categoryName: rawListing.categoryName,
      createdAt: rawListing.created_at || rawListing.createdAt,
    };

    /*if (!listing.photos || listing.photos.length === 0) {
      console.warn(`Listing ${listing.id} has no photos, redirecting.`);
      return redirect("/");
    }*/

    const userResponse = await httpClient.get(`/auth/user/${listing.userId}`);
    const user: RawUser = userResponse.data;

    if (!user) {
      console.warn(
        `User ${listing.userId} not found for listing ${listing.id}, redirecting.`,
      );
      return redirect("/");
    }

    return formatProductPageData(listing, user);
  } catch (error) {
    console.error("Failed to load product page data:", error);
    return redirect("/");
  }
};
