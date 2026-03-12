import listings from '../controllers/listing-controllers.js';
import * as listingSchema from '../schemas/listing-schema.js';

async function listingRoutes(fastify, options){
    fastify.get('/listings/mine', listingSchema.getOwnListingsSchema, listings.getOwnListings);
    fastify.get('/listings/:id', listingSchema.getListingDetailSchema, listings.getListingDetail);
    fastify.post('/listings', listingSchema.createListingSchema, listings.createListing);
    // fastify.put('/listings/:id',listings.updateListing);

    fastify.put('/listings/:id',listingSchema.updateListingSchema ,listings.updateListing);
    fastify.delete('/listings/:id',listingSchema.deleteListingSchema ,listings.deleteListing);
    fastify.get('/listings/random',listingSchema.randomLisitingSchema, listings.randomListing);
    fastify.get('/listings/search', listingSchema.searchListingSchema, listings.searchListing);
    fastify.post('/listings/photo', listings.addListingPhoto);
    fastify.delete('/listings/photo/:id', listings.deleteListingPhoto);
}

export default listingRoutes;
