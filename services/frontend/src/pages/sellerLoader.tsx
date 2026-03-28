import { redirect, type LoaderFunctionArgs } from "react-router";
import httpClient from "../utils/httpClient";

interface SellerListing {
	id: string;
	title: string;
	price?: number;
	photos?: Array<{ path: string }>;
}

export const sellerLoader = async ({ params }: LoaderFunctionArgs) => {
  try {
	const { id } = params;

	if (!id) {
	  console.warn("No seller ID provided");
	  return redirect("/");
	}

	const userPromise = httpClient.get(`/auth/user/${id}`);
    
    const productsPromise = httpClient.get(`/catalog/listings/search`, {
		params: { userId: id }
	}).catch((err) => {
		console.warn("Not able to load seller's products:", err);
		return { data: { data: [] } }; 
	});

    const [userResponse, productsResponse] = await Promise.all([userPromise, productsPromise]);
    
    const user = userResponse.data;
    const rawProducts = productsResponse.data?.data?.listings || [];
	if (!user) {
	  console.warn(`Seller ${id} not found`);
	  return redirect("/");
	}

	const apiBaseUrl = (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, "");


	return {
		id: user.id,
		name: `${user.name || ''} ${user.lastNames || ''}`.trim() || "Usuario",
		rating: user.rating || 0,
		reviewsCount: user.reviewsCount || 0,
		location: user.location || "Barcelona",
		memberSince: user.createdAt || user.created_at
			? `Member since ${new Date(user.createdAt || user.created_at).getFullYear()}`
			: "New member",
		products: Array.isArray(rawProducts) ? rawProducts.map((item: SellerListing) => {
			const priceFormatted = new Intl.NumberFormat("es-ES", {
			style: "currency",
			currency: "EUR",
			}).format(item.price || 0);

			const imageUrl = item.photos && item.photos.length > 0 
			? `${apiBaseUrl}/media/${item.photos[0].path}` 
			: "https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?auto=format&fit=crop&q=80&w=400";

			return {
				id: item.id,
				title: item.title,
				priceFormatted,
				imageUrl
			};
      	}) : []
		};

	} catch (error) {
	console.error("Error loading seller profile:", error);
	return redirect("/"); // Redirect to home if there's an error
	}
};