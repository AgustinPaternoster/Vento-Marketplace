// En tu backend (sendMessage)
const newMessage = await prisma.message.create({
    data: {
        conversationId,
        senderId: userId,
        content,
        type: 'OFFER',
        offerAmount: parseFloat(offerAmount), // Asegúrate de que se guarda como número
        offerStatus: 'PENDING' // Estado inicial
    }
});