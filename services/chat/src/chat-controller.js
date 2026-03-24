import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

//check last conversation
export const getUserConversation = async (req, reply) => {
	const userId = req.headers['x-user-id'];  //only to tester ToDo

	if (!userId){
		return reply.code(400).send({ error: 'Need to User ID (Header x-user-id)'});
	}

	try {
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

//Get history from chats-db
export const createConversation = async (req, reply) => {
	const {productId, productOwner, buyerId} = req.body;

	if (!productId || !productOwner || !buyerId)
		return reply.code(400).send( {error: 'Error: Not enough data'} );

	try{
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
