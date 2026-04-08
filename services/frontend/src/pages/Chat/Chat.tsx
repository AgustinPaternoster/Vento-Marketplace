import { useAuth } from "../../contexts/AuthContext";
import { ChatWindow } from "../../components/chat/ChatWindow";
import { ChatInput } from "../../components/chat/ChatInput";
import { useInbox } from "./hooks/useInbox";
import { useChat } from "./hooks/useChat";
import { useState, useMemo } from "react";
import httpClient from "../../utils/httpClient"

export const Chat = () => {
  // Auth context for current user data
  const { user, isLoading, isAuthenticated } = useAuth();
  const currentUserId = user?.id;

  // Custom hooks for chat data and real-time messaging
  const { inbox, activeChatId, setActiveChatId, refreshInbox } = useInbox({ currentUserId });
  const { messages, handleSendMessage } = useChat({
    currentUserId,
    activeChatId,
  });
  
  // Local state for offer management (Optimistic UI updates)
  const [localOfferStatuses, setLocalOfferStatuses] = useState<Record<string, string>>({});
  const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
  const [offerAmount, setOfferAmount] = useState<string>("");

  // Last offer detection combined with Optimistic UI state
  const { lastOffer, isAlreadyAccepted } = useMemo(() => {
    // Find the latest offer that hasn't been rejected (either in DB or locally)
    const offer = [...messages].reverse().find((m) => {
      if (m.type !== "OFFER") return false;
      const currentStatus = localOfferStatuses[m.id] || m.offerStatus || "PENDING";
      return currentStatus !== "REJECTED";
    });
    
    if (!offer) return { lastOffer: null, isAlreadyAccepted: false };

    // Check if it's accepted (either in DB or locally)
    const currentStatus = localOfferStatuses[offer.id] || offer.offerStatus || "PENDING";
    const accepted = currentStatus === "ACCEPTED";

    return { lastOffer: offer, isAlreadyAccepted: accepted };
  }, [messages, localOfferStatuses]);

  // Loading and authentication guards
  if (isLoading)
    return (
      <div className="flex h-[calc(100vh-64px)] items-center justify-center bg-slate-50">
        <p className="text-slate-500">Cargando usuario...</p>
      </div>
    );
  if (!isAuthenticated || !currentUserId)
    return (
      <div className="flex h-[calc(100vh-64px)] items-center justify-center bg-slate-50">
        <p className="text-rose-500">Necesitas iniciar sesión</p>
      </div>
    );

  // Active chat calculation
  const activeChatDetails = inbox.find((c) => c.id === activeChatId);
  const isSeller = activeChatDetails?.sellerId === currentUserId;


  // Revert acceptance: Updates message status and releases product
  const handleUndoAcceptance = async (messageId: string, productId: string) => {
    if (!activeChatId) return;
    
    // 1. Optimistic UI update (instantly change to PENDING)
    setLocalOfferStatuses(prev => ({ ...prev, [messageId]: "PENDING" }));

    try {
      await httpClient.patch(`/chats/${activeChatId}/messages/${messageId}/status`, { 
        status: "PENDING" 
      });
      await httpClient.patch(`/catalog/listings/${productId}/reserve`);

      const undoContent = "El vendedor ha deshecho la reserva. El producto vuelve a estar disponible.";

      await httpClient.post(`/chats/${activeChatId}/messages`, {
        content: undoContent,
        type: "SYSTEM",
      });
      
      handleSendMessage(undoContent, "SYSTEM");
      await refreshInbox();
    } catch (error) {
      console.error("Error al deshacer:", error);
      // Revert optimistic update on failure
      setLocalOfferStatuses(prev => ({ ...prev, [messageId]: "ACCEPTED" }));
    }
  };
  
  // Accept offer: Updates message status and reserves product
  const handleAcceptOffer = async (messageId: string, productId: string) => {
    if (!activeChatId) return;
    
    // 1. Optimistic UI update (instantly change to ACCEPTED)
    setLocalOfferStatuses(prev => ({ ...prev, [messageId]: "ACCEPTED" }));

    try {
      await httpClient.patch(`/chats/${activeChatId}/messages/${messageId}/status`, { 
        status: "ACCEPTED" 
      });
      const content = "Oferta aceptada. El producto ha sido reservado para ti.";
      await httpClient.patch(`/catalog/listings/${productId}/reserve`);
      
      await httpClient.post(`/chats/${activeChatId}/messages`, {
        content: content,
        type: "SYSTEM",
      });
      
      handleSendMessage(content, "SYSTEM");
      await refreshInbox();
    } catch (error) {
      console.error("Error al aceptar la oferta:", error);
      // Revert optimistic update on failure
      setLocalOfferStatuses(prev => ({ ...prev, [messageId]: "PENDING" }));
    }
  };

  // Reject offer: Updates message status to REJECTED
  const handleRejectOffer = async (messageId: string) => {
    if (!activeChatId) return;

    // 1. Optimistic UI update (instantly hides the panel or falls back to previous offer)
    setLocalOfferStatuses(prev => ({ ...prev, [messageId]: "REJECTED" }));

    try {
      await httpClient.patch(`/chats/${activeChatId}/messages/${messageId}/status`, { 
        status: "REJECTED" 
      });
      const content = "El vendedor ha rechazado la oferta actual.";
      await httpClient.post(`/chats/${activeChatId}/messages`, {
        content: content,
        type: "SYSTEM",
      });
      
      handleSendMessage(content, "SYSTEM");
      await refreshInbox();
    } catch (error) {
      console.error("Error while rejecting offer:", error);
      // Revert optimistic update on failure
      setLocalOfferStatuses(prev => ({ ...prev, [messageId]: "PENDING" }));
    }
  };

  // Buyer: Submit a new offer from the chat sidebar
  const handleChatSubmitOffer = async () => {
    const amount = Number(offerAmount);
    if (!activeChatId || amount <= 0) return;

    try {
      const content = `He realizado una oferta de ${amount}€`;
      await httpClient.post(`/chats/${activeChatId}/messages`, {
        content: content,
        type: "OFFER",
        offerAmount: amount
      });
      
      // Use socket to notify seller in real-time (and update local chat window)
      if (typeof handleSendMessage === 'function') {
        (handleSendMessage as (t: string, type: string, amount: number) => void)(
          content, 
          "OFFER", 
          amount
        );
      }
      
      setOfferAmount("");
      setIsOfferModalOpen(false);
      await refreshInbox();
    } catch (error) {
      console.error("Error al enviar oferta desde chat:", error);
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] w-full overflow-hidden bg-white text-slate-800">
      {/* Sidebar: Inbox List */}
      <div className="hidden w-1/3 max-w-sm flex-col border-r border-slate-200 md:flex">
        <div className="border-b border-slate-200 p-4">
          <h2 className="font-semibold">Inbox</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          {inbox.length === 0 ? (
            <p className="mt-4 p-4 text-center text-sm text-slate-400">
              No tienes conversaciones
            </p>
          ) : (
            inbox.map((chat) => (
              <div
                key={chat.id}
                onClick={() => setActiveChatId(chat.id)}
                className={`flex cursor-pointer gap-3 border-l-4 p-4 transition ${
                  activeChatId === chat.id
                    ? "border-teal-500 bg-slate-50"
                    : "border-transparent hover:bg-slate-50"
                }`}
              >
                <div className="relative flex h-14 w-14 flex-shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-100 bg-slate-200 shadow-sm">
                  <span className="absolute text-xl font-bold text-slate-500">
                    {chat.contactName.charAt(0).toUpperCase()}
                  </span>
                  {chat.avatar && (
                    <img
                      src={chat.avatar}
                      alt={chat.contactName}
                      className="relative z-10 h-full w-full object-cover"
                      onError={(e) => { e.currentTarget.style.display = "none"; }}
                    />
                  )}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-center">
                  <p className="truncate text-sm font-medium">{chat.contactName}</p>
                  <p className="truncate text-xs font-semibold text-slate-500">{chat.productName}</p>
                  {chat.lastMessage && (
                    <p className="mt-0.5 truncate text-xs text-slate-400">{chat.lastMessage}</p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Main Area: Chat Window */}
      <div className="relative flex flex-1 flex-col">
        {activeChatId ? (
          <>
            <ChatWindow
              messages={messages}
              currentUserId={currentUserId}
              contactName={activeChatDetails?.contactName || "Usuario"}
              contactAvatar={activeChatDetails?.avatar}
            />
            <ChatInput onSendMessage={handleSendMessage} />
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-slate-400">
            Selecciona una conversación
          </div>
        )}
      </div>

      {/* Sidebar: Product Details && offer management */}
      <div className="hidden w-1/4 min-w-[280px] flex-col border-l border-slate-200 bg-slate-50 p-6 lg:flex gap-4">
        {activeChatDetails ? (
          <>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="relative flex h-48 w-full items-center justify-center overflow-hidden bg-slate-100">
                {activeChatDetails.productImage ? (
                  <img
                    src={activeChatDetails.productImage}
                    alt={activeChatDetails.productName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <span className="text-sm text-slate-300">Sin imagen</span>
                )}
              </div>
              <div className="p-5">
                <h4 className="mb-2 text-lg font-bold text-slate-800">{activeChatDetails.productName}</h4>
                <p className="line-clamp-4 text-sm text-slate-500">{activeChatDetails.productDescription}</p>
              </div>
            </div>

            {/* Seller View: Manage Received Offers */}
            {lastOffer && isSeller && (
              <div className={`rounded-xl border p-5 shadow-sm transition-all ${
                isAlreadyAccepted ? "border-amber-200 bg-amber-50" : "border-teal-200 bg-teal-50"
              }`}>
                <h4 className={`mb-1 font-bold ${isAlreadyAccepted ? "text-amber-900" : "text-teal-900"}`}>
                  {isAlreadyAccepted ? "Producto Reservado" : "Oferta en curso"}
                </h4>
                <p className={`mb-4 text-3xl font-extrabold ${isAlreadyAccepted ? "text-amber-600" : "text-teal-600"}`}>
                  {lastOffer.offerAmount || 0}€
                </p>

                <div className="flex flex-col gap-2">
                  {isAlreadyAccepted ? (
                    <button
                      onClick={() => handleUndoAcceptance(lastOffer.id, activeChatDetails.productId)}
                      className="w-full rounded-lg bg-white border border-amber-300 py-2.5 font-semibold text-amber-700 shadow-sm transition hover:bg-amber-100 active:scale-95"
                    >
                      Deshacer reserva
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => handleAcceptOffer(lastOffer.id, activeChatDetails.productId)}
                        className="w-full rounded-lg bg-teal-600 py-2.5 font-semibold text-white shadow-sm transition hover:bg-teal-700 active:scale-95"
                      >
                        Aceptar y Reservar
                      </button>
                      <button
                        onClick={() => handleRejectOffer(lastOffer.id)}
                        className="w-full rounded-lg border border-rose-200 bg-white py-2 font-semibold text-rose-600 transition hover:bg-rose-50 active:scale-95"
                      >
                        Rechazar
                      </button>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Buyer View: Make a new offer */}
            {!isSeller && (
              <div className="rounded-xl border border-blue-200 bg-blue-50 p-5 shadow-sm">
                <h4 className="mb-2 font-bold text-blue-900">¿Quieres este producto?</h4>
                <button
                  onClick={() => setIsOfferModalOpen(true)}
                  className="w-full rounded-lg bg-blue-600 py-2.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 active:scale-95"
                >
                  Hacer una oferta
                </button>
              </div>
            )}
          </>
        ) : null}
      </div>

      {/* Offer Modal for Chat */}
      {isOfferModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white p-6 rounded-2xl w-full max-w-sm shadow-xl">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Hacer una Oferta</h3>
            <div className="relative my-6">
              <input
                type="number"
                value={offerAmount}
                onChange={(e) => setOfferAmount(e.target.value)}
                placeholder="0.00"
                className="w-full border border-slate-300 rounded-xl p-3 pr-8 text-lg focus:border-blue-500 outline-none"
                autoFocus
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-semibold">€</span>
            </div>
            <div className="flex gap-3 justify-end">
              <button onClick={() => setIsOfferModalOpen(false)} className="px-5 py-2.5 text-sm font-semibold text-slate-600 bg-slate-100 rounded-xl">Cancelar</button>
              <button onClick={handleChatSubmitOffer} disabled={!offerAmount || Number(offerAmount) <= 0} className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-xl disabled:opacity-50">Enviar Oferta</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};