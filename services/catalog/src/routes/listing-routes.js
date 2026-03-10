import listings from '../controllers/listing-controllers.js';

async function listingRoutes(fastify, options){
    fastify.get('/listings/search', listings.searchListing);
    fastify.get('/listings/mine', listings.getOwnListings);
    fastify.get('/listings/:id', listings.getListingDetail);
    fastify.post('/listings',listings.createListing);
    fastify.put('/listings/:id', listings.updateListing);
    fastify.post('/listings/photo', listings.addListingPhoto);
    fastify.delete('/listings/:id', listings.deleteListing);
    fastify.delete('/listings/photo/:id', listings.deleteListingPhoto);
    fastify.get('/listings/random', listings.randomListing);
}

export default listingRoutes;
