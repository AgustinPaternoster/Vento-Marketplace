import { useLoaderData } from 'react-router';
import { ReviewCard } from '../../components/ReviewCard/ReviewCard';
import { StarRating } from '../../components/StarRating';
import type { ReviewsPageLoaderData } from './types';

export const Reviews = () => {
  const { userName, reviews, stats } = useLoaderData() as ReviewsPageLoaderData;

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Valoraciones</p>
        <h1 className="text-2xl font-semibold text-slate-900 sm:text-3xl">Resenas recibidas</h1>
        <p className="text-sm text-slate-500">Mira lo que otros compradores opinan sobre tus ventas.</p>
      </div>

      <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-sm">
        <div className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
          {userName}
        </div>
        <StarRating rating={stats.reviewAvg} totalReviews={stats.totalReviews} size="sm" />
      </div>

      {reviews.length === 0 ? (
        <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-100 bg-slate-50/50 p-12 text-center">
          <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-slate-200/50">
            <span className="text-4xl">⭐</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900">Aun no tienes valoraciones</h3>
          <p className="mt-1 max-w-xs text-sm text-slate-500">
            Cuando completes mas ventas, aqui apareceran las opiniones de compradores.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}
    </div>
  );
};
