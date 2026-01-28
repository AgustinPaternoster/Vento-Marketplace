import {tester} from '../controllers/listing-controllers.js';

async function productRoutes(fastify, options){
    fastify.get('/', tester );
}

export default productRoutes;
