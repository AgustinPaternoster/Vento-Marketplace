import reviews from '../controllers/reviews-controllers.js';
import * as reviewsSchemas from '../schemas/reviews-schemas.js';

async function reviewsRoutes(fastify, options) {
    // fastify.get('/reviews', reviewsSchemas.getOwnReviewsSchema , reviews.getReviewsByUser);
    fastify.get('/reviews/:userId', reviewsSchemas.getReviewsByUser , reviews.getReviewsByUser);

    fastify.post('/reviews', reviewsSchemas.createReviewsSchema, reviews.createReviews);
}

export default reviewsRoutes;