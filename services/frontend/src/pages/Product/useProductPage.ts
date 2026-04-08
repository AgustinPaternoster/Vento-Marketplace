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
          : "Error desconocido";

      console.error(
        "Error DETALLADO al iniciar conversación:",
        axios.isAxiosError(error) ? error.response?.data || error : error,
      );
      alert(`Fallo en el servidor: ${errorMessage}`);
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
  };
};
