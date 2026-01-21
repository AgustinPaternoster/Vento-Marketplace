import {tester} from '../controllers/chat-controllers.js';

async function routes(fastify, options){
    fastify.get('/', tester );
}

export default routes;