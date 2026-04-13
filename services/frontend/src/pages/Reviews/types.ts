import type { ReviewStats, ReviewWithBuyer } from '../../types/reviewTypes';

export interface ReviewsPageLoaderData {
  userName: string;
  reviews: ReviewWithBuyer[];
  stats: ReviewStats;
}
