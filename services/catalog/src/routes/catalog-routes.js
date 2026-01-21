import {tester} from '../controllers/catalog-controllers.js';

async function routes(fastify, options){
    fastify.get('/', tester );
}

export default routes;
