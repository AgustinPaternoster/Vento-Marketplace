import {tester} from '../controllers/auth-controllers.js';

async function routes(fastify, options){
    fastify.get('/', tester );
}

export default routes;
