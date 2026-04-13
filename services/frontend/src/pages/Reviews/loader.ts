import { redirect } from 'react-router';
import httpClient from '../../utils/httpClient';
import { enrichReviews } from '../../utils/reviewUtils';
import type { RawReview } from '../../types/reviewTypes';
import type { ReviewsPageLoaderData } from './types';

interface AuthMeResponse {
  data?: {
    id?: string;
    name?: string;
    lastNames?: string;
    last_names?: string;
  };
}

const isReceivedReview = (review: RawReview): boolean => {
  const stars = Number(review.stars ?? 0);
  const listingId = String(review.listingId ?? review.listingid ?? '').trim();
  const buyerId = String(review.buyerId ?? review.buyerid ?? review.buyer_id ?? '').trim();
  return stars >= 1 && Boolean(listingId) && Boolean(buyerId);
};

export const reviewsLoader = async (): Promise<ReviewsPageLoaderData | Response> => {
  try {
    const meResponse = await httpClient.get<AuthMeResponse>('/auth/me');
    const currentUser = meResponse.data?.data;

    if (!currentUser?.id) {
      return redirect('/login');
    }

    const [reviewsResponse, statsResponse] = await Promise.all([
      httpClient.get(`/catalog/reviews/${currentUser.id}`).catch(() => ({ data: { data: [] as RawReview[] } })),
      httpClient
        .get(`/catalog/reviews/user/${currentUser.id}/stats`)
        .catch(() => ({ data: { data: { totalReviews: 0, reviewAvg: 0 } } })),
    ]);

    const rawReviews = ((reviewsResponse.data?.data ?? []) as RawReview[]).filter(isReceivedReview);
    const rawStats = statsResponse.data?.data ?? { totalReviews: 0, reviewAvg: 0 };

    const reviews = await enrichReviews(rawReviews);

    return {
      userName:
        `${currentUser.name ?? ''} ${currentUser.lastNames ?? currentUser.last_names ?? ''}`.trim() ||
        'tu perfil',
      reviews,
      stats: {
        userId: currentUser.id,
        totalReviews: parseInt(String(rawStats.totalReviews ?? 0), 10),
        reviewAvg: parseFloat(String(rawStats.reviewAvg ?? 0)),
      },
    };
  } catch {
    return redirect('/login');
  }
};
