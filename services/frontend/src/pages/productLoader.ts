import { redirect } from "react-router";
import httpClient from "../utils/httpClient";
import { formatProductPageData, type RawListing, type RawUser } from "./productUtils";

export const productLoader = async () => {
  try {
    const listingResponse = await httpClient.get("/catalog/listings/random");
    const listing: RawListing = listingResponse.data.data;

    if (!listing || !listing.id) {
      return redirect("/404");
    }

    if (!listing.photos || listing.photos.length === 0) {
      console.warn(`Listing ${listing.id} has no photos, redirecting.`);
      return redirect("/404");
    }

    const userResponse = await httpClient.get(`/auth/users/${listing.userId}`);
    const user: RawUser = userResponse.data.data;

    if (!user) {
      console.warn(`User ${listing.userId} not found for listing ${listing.id}, redirecting.`);
      return redirect("/404");
    }

    return formatProductPageData(listing, user);

  } catch (error) {
    console.error("Failed to load product page data:", error);
    return redirect("/404");
  }
};
