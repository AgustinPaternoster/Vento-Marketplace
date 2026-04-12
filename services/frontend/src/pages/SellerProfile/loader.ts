import { redirect, type LoaderFunctionArgs } from "react-router";
import httpClient from "../../utils/httpClient";
import type { Product } from "../../types/searchTypes";
import type { SellerProfileLoaderData } from "./types";
import type { Review, ReviewWithBuyer } from "../../types/reviewTypes";

// Interface for handling backend naming inconsistencies
interface RawReview extends Omit<Review, "listingId" | "buyerId"> {
  buyerId?: string;
  buyerid?: string;
  buyer_id?: string;
  listingId?: string;
  listingid?: string;
  listing_id?: string;
  id?: string;
}

export const sellerLoader = async ({ params }: LoaderFunctionArgs): Promise<SellerProfileLoaderData | Response> => {
  try {
    const { id: sellerId } = params;

    if (!sellerId) {
      console.warn("No seller ID provided");
      return redirect("/");
    }

    let currentUser = null;
    try {
      const meResponse = await httpClient.get("/auth/me");
      currentUser = meResponse.data?.data;
    } catch {
      // Ignore unauthetntic user
    }

    if (currentUser && currentUser.id === sellerId) {
      return redirect("/my-products");
    }

    const [userResponse, productsResponse, reviewsResponse, statsResponse] = await Promise.all([
      httpClient.get(`/auth/user/${sellerId}`),
      httpClient.get(`/catalog/listings/user/${sellerId}`).catch(err => {
        console.warn("Failed to load seller's products:", err);
        return { data: { data: [] } };
      }),
      httpClient.get(`/catalog/reviews/${sellerId}`).catch(err => {
        console.warn("Failed to load reviews:", err);
        return { data: { data: [] } };
      }),
      httpClient.get(`/catalog/reviews/user/${sellerId}/stats`).catch(err => {
        console.warn("Failed to load review stats:", err);
        return { data: { data: { totalReviews: 0, reviewAvg: 0 } } };
      })
    ]);

    const user = userResponse.data;
    if (!user) {
      console.warn(`Seller ${sellerId} not found`);
      return redirect("/");
    }

    const rawProducts = productsResponse.data?.data || [];
    const rawReviews = (reviewsResponse.data?.data || []) as RawReview[];
    const rawStats = statsResponse.data?.data || { totalReviews: 0, reviewAvg: 0 };

    const uniqueBuyerIds = Array.from(new Set(
      rawReviews
        .map(r => r.buyerId || r.buyerid || r.buyer_id)
        .filter((id): id is string => !!id && id !== "undefined")
    ));
    
    const buyersData = await Promise.all(
      uniqueBuyerIds.map(buyerId => 
        httpClient.get(`/auth/user/${buyerId}`)
          .then(res => res.data)
          .catch((err) => {
            console.warn(`Failed to load buyer ${buyerId}:`, err);
            return null;
          })
      )
    );

    const buyerMap = new Map(
      buyersData
        .filter(b => b !== null && b.id)
        .map(b => [b.id, { 
          name: `${b.name || ''} ${b.lastNames || ''}`.trim() || "Usuario",
          avatar: b.avatarUrl,
          createdAt: b.createdAt || b.created_at
        }])
    );

    // 4. Enriquecer las reseñas
    const enrichedReviews: ReviewWithBuyer[] = rawReviews.map(review => {
      const bId = review.buyerId || review.buyerid || review.buyer_id;
      const lId = review.listingId || review.listingid || review.listing_id;
      const buyerInfo = bId ? buyerMap.get(bId) : null;
      
      return {
        ...review,
        id: review.id || `${bId}-${lId}`,
        buyerId: bId || "unknown",
        listingId: lId || "unknown",
        buyerName: buyerInfo?.name || "Comprador",
        buyerAvatar: buyerInfo?.avatar,
        buyerSince: buyerInfo?.createdAt
      };
    });

    return {
      seller: {
        id: user.id,
        name: `${user.name || ''} ${user.lastNames || ''}`.trim() || "Usuario",
        location: user.location || "Barcelona",
        memberSince: user.createdAt || user.created_at
          ? `Miembro desde ${new Date(user.createdAt || user.created_at).getFullYear()}`
          : "Nuevo miembro",
      },
      products: (Array.isArray(rawProducts) ? rawProducts : []) as Product[],
      reviews: enrichedReviews,
      stats: {
        userId: sellerId,
        totalReviews: parseInt(String(rawStats.totalReviews || 0), 10),
        reviewAvg: parseFloat(String(rawStats.reviewAvg || 0))
      }
    };

  } catch (error) {
    console.error("Error loading seller profile:", error);
    return redirect("/");
  }
};
