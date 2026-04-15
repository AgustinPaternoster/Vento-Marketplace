import httpClient from '../../utils/httpClient';
import { enrichReviews } from '../../utils/reviewUtils';
import type { ReviewWithBuyer, RawReview } from '../../types/reviewTypes';

export const myReviewsLoader = async (): Promise<ReviewWithBuyer[]> => {
  try {
    const authMeResponse = await httpClient.get('/auth/me');
    const currentUser = authMeResponse.data.data;

    if (!currentUser) {
      return [];
    }

    const userId = currentUser.id;

    const reviewsResponse = await httpClient.get(`/catalog/reviews/${userId}`);
    const rawReviews = (reviewsResponse.data.data ?? []) as RawReview[];

    if (rawReviews.length === 0) {
      return [];
    }

    // Use centralized enrichment utility
    return await enrichReviews(rawReviews);

  } catch (error: unknown) {
    console.error('Failed to fetch and enrich my reviews:', error);
    return [];
  }
};
