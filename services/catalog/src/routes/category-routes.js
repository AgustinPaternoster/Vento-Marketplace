import categories from '../controllers/category-controllers.js';


export default async function categoryRoutes(fastify, options) {
    fastify.get('/categories', categories.getAllCategories);
    
}
