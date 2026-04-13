import httpClient from './httpClient';
import type { ReviewWithBuyer, RawReview } from '../types/reviewTypes';

/**
 * Enriches a list of raw reviews by fetching buyer profiles from Auth service.
 * Listing details (title, category) are now provided by the Catalog backend directly.
 * 
 * @param rawReviews - The basic review data from Catalog service
 * @returns A promise that resolves to an array of complete ReviewWithBuyer objects
 */
export const enrichReviews = async (rawReviews: RawReview[]): Promise<ReviewWithBuyer[]> => {
  if (!rawReviews || rawReviews.length === 0) {
    return [];
  }

  try {
    // 1. Identify unique buyer IDs for batch fetching
    const buyerIds = [...new Set(rawReviews.map((r) => r.buyerId || r.buyerid || r.buyer_id))].filter(Boolean);

    // 2. Fetch profiles from Auth service in parallel
    const buyerProfiles = await Promise.all(
      buyerIds.map((id) =>
        httpClient.get(`/auth/user/${id}`)
          .then((res) => res.data) // Auth service returns the user object directly
          .catch(() => null)
      )
    );

    const buyerMap = new Map();
    buyerProfiles.forEach((profile) => {
      if (profile && profile.id) {
        buyerMap.set(profile.id, profile);
      }
    });

    // 3. Map and consolidate the enriched data
    return rawReviews.map((review) => {
      const bId = (review.buyerId || review.buyerid || review.buyer_id || '') as string;
      const buyer = buyerMap.get(bId);

      return {
        id: review.id || `${review.listingId || review.listingid || 'unknown'}-${bId}`,
        listingId: (review.listingId || review.listingid || '') as string,
        buyerId: bId,
        stars: Number(review.stars || 0),
        review: review.review || '',
        createdAt: (review.createdAt || review.created_at || new Date().toISOString()) as string,
        // Provided by enriched Catalog backend:
        title: review.title || 'Producto de Vento',
        path: review.path || '',
        categoryName: review.categoryName || 'Varios',
        // Enriched from Auth:
        buyerName: buyer ? `${buyer.name} ${buyer.lastNames || ''}`.trim() : 'Usuario de Vento',
        buyerAvatar: buyer?.avatarUrl || null,
        // Now using terms_accepted_at from Auth as createdAt
        buyerSince: (buyer?.createdAt || review.createdAt || review.created_at || '') as string
      };
    });
  } catch (error) {
    console.error('Error enriching reviews:', error);
    return rawReviews.map(r => {
      const bId = (r.buyerId || r.buyerid || r.buyer_id || '') as string;
      return {
        id: r.id || `${r.listingId || r.listingid || 'unknown'}-${bId}`,
        listingId: (r.listingId || r.listingid || '') as string,
        buyerId: bId,
        stars: Number(r.stars || 0),
        review: r.review || '',
        createdAt: (r.createdAt || r.created_at || new Date().toISOString()) as string,
        title: r.title || 'Producto de Vento',
        path: r.path || '',
        categoryName: r.categoryName || 'Varios',
        buyerName: 'Usuario de Vento'
      };
    });
  }
};
