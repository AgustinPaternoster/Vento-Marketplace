import listings from '../controllers/listing-controllers.js';

async function listingRoutes(fastify, options){
    fastify.get('/listings', listings.getListings);
    fastify.get('/listings/mine', listings.getOwnListings);
    fastify.post('/listings',listings.createListing);
    fastify.put('/listings/:idListing', listings.updateListing);
}

export default listingRoutes;
