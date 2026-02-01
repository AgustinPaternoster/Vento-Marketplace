import listings from '../controllers/listing-controllers.js';

async function listingRoutes(fastify, options){
    fastify.get('/listings', listings.getListings);
    fastify.post('/listings',listings.createListing);
}


export default listingRoutes;
