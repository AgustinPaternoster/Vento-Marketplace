import reviews from '../controllers/reviews-controllers.js';
import * as reviewsSchemas from '../schemas/reviews-schemas.js';

async function reviewsRoutes(fastify, options) {
    fastify.get('/reviews/mine', reviewsSchemas.getOwnReviewsSchema , reviews.getOwnReviews);
    fastify.post('/reviews', reviewsSchemas.createReviewsSchema, reviews.createReviews);
}

export default reviewsRoutes;