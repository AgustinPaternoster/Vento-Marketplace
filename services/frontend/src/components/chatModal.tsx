import { useEffect, useState } from 'react';
import httpClient from '../utils/httpClient';

interface ChatModalProps {
  seller: { id: string | number; name: string; memberSince?: string };
  productId: string | number;
  conversationId: string | number;
  onClose: () => void;
}

interface ChatHistoryMessage {
  id?: string | number;
  content?: string;
  message?: string;
}

export const ChatModal = ({ seller, productId, conversationId, onClose }: ChatModalProps) => {
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatHistoryMessage[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);

  useEffect(() => {
	const fetchHistory = async () => {
	  try {
		const response = await httpClient.get(`/chats/${conversationId}/messages`);
		setChatHistory(response.data || []);
	  } catch (error) {
		console.error("Error loading chat history:", error);
	  } finally {
		setIsLoadingHistory(false);
	  }
	};

	if (conversationId) {
	  fetchHistory();
	}
  }, [conversationId]);

  const handleSendMessage = async (e: React.FormEvent) => {
	e.preventDefault();
	if (!message.trim()) return;
	setIsSubmitting(true); //Activate loading state
	try {
		await httpClient.post(`/chats/${conversationId}/messages`, {
			receiverId: seller.id,
			productId: productId,
			conversationId: conversationId,
			content: message,
		});
	console.log(`Sent to ${seller.name} (Product: ${productId}):`, message);
	onClose();
  } catch (error) {
	console.error("Error sending message:", error);
  }	 finally {	setIsSubmitting(false);} //Deactivate loading state regardless of success or failure
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm transition-opacity"
      onClick={onClose}
    >
      <div className="w-full max-w-md flex-col rounded-2xl bg-white shadow-2xl overflow-hidden flex max-h-[90vh]" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center font-bold">
              {seller.name.charAt(0).toUpperCase()}
            </div>
            <h3 className="font-bold text-slate-800">Mensaje para {seller.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 hover:bg-slate-200 hover:text-slate-600 transition-colors"
          >
            ✕
          </button>
        </div>
        
        {/* Historial de Chat (Centro) */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50/50 min-h-[150px]">
          {isLoadingHistory ? (
            <p className="text-center text-sm text-slate-400">Cargando mensajes...</p>
          ) : chatHistory.length === 0 ? (
            <p className="text-center text-sm text-slate-400 mt-4">No hay mensajes anteriores. ¡Rompe el hielo!</p>
          ) : (
            <div className="flex flex-col gap-3">
              {/* Aquí pintaríamos los mensajes. Asumo que tienen una propiedad 'content' */}
              {chatHistory.map((msg, idx) => (
                <div key={msg.id || idx} className="bg-white border border-slate-100 p-3 rounded-xl shadow-sm text-sm text-slate-700 w-fit max-w-[85%]">
                  {msg.content || msg.message}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer: Input Form */}
        <form onSubmit={handleSendMessage} className="flex flex-col gap-4 p-6 border-t border-slate-100 bg-white shrink-0">
          <textarea
            className="w-full resize-none rounded-xl border border-slate-300 bg-slate-50 p-4 text-sm text-slate-800 focus:border-teal-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-teal-500 transition-all"
            rows={3}
            placeholder={`Hola, me interesa este artículo...`}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
            autoFocus
            disabled={isSubmitting}
          />

          <div className="flex justify-end gap-3">
            <button 
              type="button" 
              onClick={onClose} 
              disabled={isSubmitting}
              className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100 transition-colors disabled:opacity-50"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting || !message.trim()} 
              className="rounded-full bg-teal-500 px-5 py-2.5 text-sm font-bold text-white hover:bg-teal-600 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Enviando..." : "Enviar mensaje"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};