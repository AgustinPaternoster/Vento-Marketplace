import { getUserConversation, createConversation, getChatHistory } from '../chat-controller.js';

async function chatRoutes(fastify, options) {
	//Get API/chats, my chats
	fastify.get('/chats', getUserConversation);
	//Get API/chats history
	fastify.get('/chats/:conversationId/messages', getChatHistory);
	//Post API/chats, create chat
	fastify.post('/chats', createConversation);
}

export default chatRoutes;
