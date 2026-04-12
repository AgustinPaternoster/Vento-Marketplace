import React from 'react';
import { 
  ReviewUserHeader, 
  ReviewProductAttachment 
} from '../../ReviewCard/components';
import { StarRating } from '../../StarRating';
import { formatRelativeDate } from '../../../utils/dateUtils';
import type { ReviewWithBuyer } from '../../../types/reviewTypes';

interface CompactReviewItemProps {
  review: ReviewWithBuyer;
  onAction?: () => void;
}

export const CompactReviewItem: React.FC<CompactReviewItemProps> = ({ review, onAction }) => {
  return (
    <div 
      id={`review-${review.id}`}
      className="py-10 border-b border-slate-100 last:border-0 flex flex-col gap-5 transition-colors"
    >
      {/* User Header */}
      <ReviewUserHeader 
        buyerId={review.buyerId}
        buyerName={review.buyerName}
        buyerAvatar={review.buyerAvatar}
        buyerSince={review.buyerSince}
        onClick={onAction}
      />

      {/* Main Review Body */}
      <div className="flex flex-col gap-3">
        {/* Rating & Date */}
        <div className="flex items-center gap-3 shrink-0">
          <StarRating rating={review.stars} showText={false} size="sm" />
          <span className="text-[11px] md:text-xs text-slate-400 font-bold uppercase tracking-wider">
            {formatRelativeDate(review.createdAt)}
          </span>
        </div>

        {/* Review Text (FULL - No truncation) */}
        <div className="text-slate-700 text-[15px] md:text-[16px] leading-relaxed italic mb-1">
          <p className="whitespace-pre-wrap">
            "{review.review}"
          </p>
        </div>

        {/* Product Attachment */}
        <div className="mt-2 w-full">
          <ReviewProductAttachment 
            listingId={review.listingId}
            title={review.title}
            imagePath={review.path}
            categoryName={review.categoryName}
            isSmall={true}
          />
        </div>
      </div>
    </div>
  );
};
