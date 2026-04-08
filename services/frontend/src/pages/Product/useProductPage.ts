import { useState } from "react";
import { useLoaderData } from "react-router";
import axios from "axios";
import httpClient from "../../utils/httpClient";
import { useAuth } from "../../contexts/AuthContext";
import type { ProductDetail } from "./types";

export const useProductPage = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [isCreatingChat, setIsCreatingChat] = useState(false);
  const data = useLoaderData() as ProductDetail;
  const { user } = useAuth();

  const isOwner = !!user && user.id === data?.seller?.id;

  const handleOpenChat = async () => {
    try {
      setIsCreatingChat(true);
      const response = await httpClient.post("/chats", {
        productId: data.id,
        productOwner: data.seller.id,
      });

      setConversationId(response.data.id);
      setIsChatOpen(true);
    } catch (error: unknown) {
      const errorMessage = axios.isAxiosError<{ message?: string; error?: string }>(error)
        ? error.response?.data?.message || error.response?.data?.error || error.message
        : error instanceof Error
          ? error.message
          : "Unknown error";

      console.error(
        "Detailed error opening conversation:",
        axios.isAxiosError(error) ? error.response?.data || error : error,
      );
      alert(`Server error: ${errorMessage}`);
    } finally {
      setIsCreatingChat(false);
    }
  };

  const handleSendOffer = async (amount: number) => {
    try {
      setIsCreatingChat(true);
      let currentConversationId = conversationId;

      // 1. Get or create the conversation if it doesn't exist in local state yet
      if (!currentConversationId) {
        const chatResponse = await httpClient.post("/chats", {
          productId: data.id,
          productOwner: data.seller.id,
        });
        currentConversationId = chatResponse.data.id;
        setConversationId(currentConversationId);
      }

      // 2. Send the offer message to the conversation
      if (currentConversationId) {
        await httpClient.post(`/chats/${currentConversationId}/messages`, {
          content: `Oferta enviada: ${amount}€`, // Fallback text for old clients or notifications
          type: "OFFER",
          offerAmount: amount,
        });
        
        // 3. Open the chat modal to show the sent offer
        setIsChatOpen(true);
      }
    } catch (error: unknown) {
      const errorMessage = axios.isAxiosError<{ message?: string; error?: string }>(error)
        ? error.response?.data?.message || error.response?.data?.error || error.message
        : error instanceof Error
          ? error.message
          : "Unknown error";

      console.error(
        "Detailed error sending offer:",
        axios.isAxiosError(error) ? error.response?.data || error : error,
      );
      alert(`Server error while sending offer: ${errorMessage}`);
    } finally {
      setIsCreatingChat(false);
    }
  };

  return {
    data,
    isChatOpen,
    setIsChatOpen,
    conversationId,
    isCreatingChat,
    handleOpenChat,
    isOwner,
    handleSendOffer,
  };
};