import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const updateConversation = async (req, reply) => {
	const { conversationId } = req.params;
	const { status } = req.body;

	try {
		const updatedConversation = await prisma.conversation.update({
			where: { id: conversationId },
			data: { offerStatus: status }
		});
		return updatedConversation;
	}
	catch (error) {
		return reply.code(500).send({ error: 'Error updating conversation' });
	}
};


//check last conversation
export const getUserConversation = async (req, reply) => {
	try {
		await req.jwtVerify();
		const userId = req.user.id;

		const chats = await prisma.conversation.findMany({
			where: {
				OR: [
					{ buyerId: userId },
					{ productOwner: userId }
				]
			},
			include: {
				messages: {
					take: 1,
					orderBy: { createdAt : 'desc' }
				}
			},
			orderBy: { updatedAt : 'desc' }
		});
		return chats;
	}
	catch (error) {
		req.log.error(error);
		if (error.code === 'FST_JWT_NO_AUTHORIZATION_IN_COOKIE' || error.code === 'FST_JWT_AUTHORIZATION_TOKEN_INVALID') {
			return reply.code(401).send({ error: 'No autorizado' });
		}

		return reply.code(500).send({ error: 'Error: Not found chats' });
	}
};

export const getChatHistory = async (req, reply) => {
	const { conversationId } = req.params;

	try {
		const messages = await prisma.message.findMany({
			where: { conversationId },
			orderBy: { createdAt: 'asc' }
		});
		return messages;
	}
	catch (error) {
		req.log.error(error);
		return reply.code(500).send({ error: 'Error reading history'});
	}
};

export const updateOfferStatus = async (req, reply) => {
    const { messageId } = req.params; 
    const { status } = req.body;

    try {
        const updatedMessage = await prisma.message.update({
            where: { id: messageId },
            data: { offerStatus: status }
        });
        return updatedMessage;
    } catch (error) {
        req.log.error(error);
        return reply.code(500).send({ error: "No se pudo actualizar la oferta" });
    }
};

//Get history from chats-db
export const createConversation = async (req, reply) => {
	const {productId, productOwner } = req.body;

	if (!productId || !productOwner )
		return reply.code(400).send( {error: 'Error: Not enough data'} );

	try{
		await req.jwtVerify();
		const buyerId = req.user.id;

		if (buyerId === productOwner) {
            return reply.code(400).send({ error: 'Error: You cannot chat with yourself' });
        }

		let conversation = await prisma.conversation.findFirst({
			where: {
				productId,
				productOwner,
				buyerId
			}
		});

		if (!conversation) {
			conversation =  await prisma.conversation.create({
				data: {
					productId,
					productOwner,
					buyerId
				}
			});
		}
		return conversation;
	}
	catch (error) {
		req.log.error(error);
		reply.code(500).send({ error: 'Cant find chat'});
	}
};

export const sendMessage = async (req, reply) => {
	const { conversationId } = req.params;
	const { content, type, offerAmount, offerStatus } = req.body;

	if (!content) {
		return reply.code(400).send({ error: 'Message content is required' });
	}

	try {
		await req.jwtVerify();
		const userId = req.user.id;

		const newMessage = await prisma.message.create({
			data: {
				conversationId,
				senderId: userId,
				content,
				type: type || 'TEXT',
				offerAmount: offerAmount ? parseFloat(offerAmount) : null,
				offerStatus: type === 'OFFER' ? (offerStatus || 'PENDING') : null
			}
		});
		return reply.code(201).send(newMessage);
	} catch (error) {
		req.log.error(error);
		return reply.code(500).send({ error: 'Error sending message' });
	}
};