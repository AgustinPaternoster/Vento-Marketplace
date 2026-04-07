import { redirect, type LoaderFunctionArgs } from "react-router";
import httpClient from "../../utils/httpClient";
import type { Product } from "../../types/searchTypes";
import type { SellerProfileLoaderData } from "./types";

export const sellerLoader = async ({ params }: LoaderFunctionArgs): Promise<SellerProfileLoaderData | Response> => {
  try {
	const { id } = params;

	if (!id) {
	  console.warn("No seller ID provided");
	  return redirect("/");
	}

	let currentUser = null;
	try {
	  const meResponse = await httpClient.get("/auth/me");
	  currentUser = meResponse.data?.data;
	} catch {
	  // User not authenticated, continue
	}

	if (currentUser && currentUser.id === id) {
	  return redirect("/my-products");
	}

	const userPromise = httpClient.get(`/auth/user/${id}`);

    const productsPromise = httpClient.get(`/catalog/listings/user/${id}`).catch((err) => {
		console.warn("Not able to load seller's products:", err);
		return { data: { data: [] } }; 
	});

    const [userResponse, productsResponse] = await Promise.all([userPromise, productsPromise]);

    const user = userResponse.data;
    const rawProducts = productsResponse.data?.data || [];
	if (!user) {
	  console.warn(`Seller ${id} not found`);
	  return redirect("/");
	}

	return {
		seller: {
			id: user.id,
			name: `${user.name || ''} ${user.lastNames || ''}`.trim() || "Usuario",
			location: user.location || "Barcelona",
			memberSince: user.createdAt || user.created_at
				? `Member since ${new Date(user.createdAt || user.created_at).getFullYear()}`
				: "New member",
		},
		products: (Array.isArray(rawProducts) ? rawProducts : []) as Product[]
	};

	} catch (error) {
	console.error("Error loading seller profile:", error);
	return redirect("/"); // Redirect to home if there's an error
	}
};