import { getUserConversation, createConversation, getChatHistory, sendMessage, updateOfferStatus } from "../chat-controller.js";

async function chatRoutes(fastify, options) {
    const sendMessageSchema = {
        body: {
            type: 'object',
            required: ['content'],
            properties: {
                content: { type: 'string' },
                type: { type: 'string' },
                offerAmount: { type: ['number', 'null'] }
            }
        }
    };

    fastify.get('/chats', getUserConversation);
    fastify.get('/chats/:conversationId/messages', getChatHistory);
    fastify.post('/chats', createConversation);
    fastify.patch('/chats/:conversationId/messages/:messageId/status', updateOfferStatus);
    
    fastify.post('/chats/:conversationId/messages', { schema: sendMessageSchema }, sendMessage);
}

export default chatRoutes;