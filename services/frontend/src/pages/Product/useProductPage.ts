import { useState, useEffect } from "react";
import { useLoaderData, useNavigate } from "react-router";
import axios from "axios";
import { toast } from "sonner";
import httpClient from "../../utils/httpClient";
import { useAuth } from "../../contexts/AuthContext";
import type { ProductDetail } from "./types";

export const useProductPage = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [isCreatingChat, setIsCreatingChat] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [favoritesCount, setFavoritesCount] = useState<number>(0);
  const data = useLoaderData() as ProductDetail;
  const { user } = useAuth();
  const navigate = useNavigate();

  const isOwner = !!user && user.id === data?.seller?.id;

  useEffect(() => {
    if (!data?.id || !isOwner) return;

    const fetchFavCount = async () => {
      try {
        const response = await httpClient.get(`/catalog/wishlist/count/${data.id}`);
        const countValue = response.data.data?.TotalWishlistCount;
        setFavoritesCount(countValue ? parseInt(String(countValue), 10) : 0);
      } catch (error) {
        console.error('Failed to fetch favorites count:', error);
      }
    };

    fetchFavCount();
  }, [data?.id, isOwner]);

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

  const handleDelete = async () => {
    if (!data?.id) return;

    try {
      setIsDeleting(true);
      await httpClient.delete(`/catalog/listings/${data.id}`);
      toast.success("Anuncio eliminado");
      navigate("/my-products");
    } catch (error: unknown) {
      const errorMessage = axios.isAxiosError<{ message?: string; error?: string }>(error)
        ? error.response?.data?.message || error.response?.data?.error || error.message
        : error instanceof Error
          ? error.message
          : "Error desconocido";

      console.error("Error al eliminar producto:", error);
      toast.error(`No se pudo eliminar el anuncio: ${errorMessage}`);
    } finally {
      setIsDeleting(false);
      setShowDeleteConfirm(false);
    }
  };

  const handleEdit = () => {
    navigate(`/my-products/${data.id}/edit`);
  };

  return {
    data,
    isChatOpen,
    setIsChatOpen,
    conversationId,
    isCreatingChat,
    handleOpenChat,
    isOwner,
    isDeleting,
    showDeleteConfirm,
    setShowDeleteConfirm,
    handleDelete,
    handleEdit,
    favoritesCount,
  };
};
