import { useState, useEffect, useCallback } from "react";
import httpClient from "../../../utils/httpClient";
import type {
  InboxChat,
  ChatSummary,
  UserProfileResponse,
  ProductDetailsResponse,
} from "../types";

interface UseInboxProps {
  currentUserId?: string;
}

export const useInbox = ({ currentUserId }: UseInboxProps) => {
  const [inbox, setInbox] = useState<InboxChat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const apiBaseUrl = (import.meta.env.VITE_API_URL ?? "/api").replace(/\/$/, "");

  const refreshInbox = useCallback(async () => {
    if (!currentUserId) return;

    try {
      setIsLoading(true);
      const res = await httpClient.get("/chats");
      const data = res.data as ChatSummary[];

      if (Array.isArray(data)) {
        const formattedInbox = await Promise.all(
          data.map(async (chat: ChatSummary) => {
            const otherUserId =
              chat.buyerId === currentUserId ? chat.productOwner : chat.buyerId;

            let contactName = chat.buyerId === currentUserId ? "Vendedor" : "Comprador";
            let avatar = undefined;
            let productName = `Producto ID: ${chat.productId}`;
            let productImage = undefined;
            let productDescription = "Sin descripción";

            try {
              const userRes = await httpClient.get(`/auth/user/${otherUserId}`);
              const userResponse = userRes.data as UserProfileResponse;
              const userData = userResponse.user || userResponse.data || userResponse;

              if (userData) {
                contactName = userData.name
                  ? `${userData.name} ${userData.last_names || ""}`.trim()
                  : contactName;

                const rawAvatar = userData.avatar_url || userData.avatarUrl || userData.avatar;
                if (rawAvatar) {
                  if (rawAvatar.startsWith("http")) {
                    avatar = rawAvatar;
                  } else if (rawAvatar.startsWith("/api/media")) {
                    avatar = `${apiBaseUrl.replace("/api", "")}${rawAvatar}`;
                  } else {
                    const cleanPath = rawAvatar.startsWith("/")
                      ? rawAvatar.slice(1)
                      : rawAvatar;
                    avatar = `${apiBaseUrl}/media/${cleanPath}`;
                  }
                }
              }
            } catch {
              console.warn("Failed to load user profile for ID:", otherUserId);
            }

            try {
              const productRes = await httpClient.get(
                `/catalog/listings/${chat.productId}`
              );
              const productData = (productRes.data as ProductDetailsResponse)
                .data;

              if (productData) {
                productName = productData.title || productName;
                productDescription =
                  productData.description || productDescription;

                if (
                  productData.photos &&
                  Array.isArray(productData.photos) &&
                  productData.photos.length > 0
                ) {
                  const rawPath = productData.photos[0].path;

                  if (rawPath.startsWith("http")) {
                    productImage = rawPath;
                  } else if (rawPath.startsWith("/api/media")) {
                    productImage = `${apiBaseUrl.replace("/api", "")}${rawPath}`;
                  } else {
                    const cleanPath = rawPath.startsWith("/")
                      ? rawPath.slice(1)
                      : rawPath;
                    productImage = `${apiBaseUrl}/media/${cleanPath}`;
                  }
                }
              }
            } catch {
              console.warn("Failed to load product details for ID:", chat.productId);
            }

            return {
              id: chat.id,
              productId: chat.productId,
              sellerId: chat.productOwner,
              contactName,
              avatar,
              productName,
              productImage,
              productDescription,
              lastMessage:
                chat.messages && chat.messages.length > 0
                  ? chat.messages[0].content
                  : "Sin mensajes",
            };
          })
        );

        setInbox(formattedInbox);
        if (formattedInbox.length > 0 && !activeChatId) {
          setActiveChatId(formattedInbox[0].id);
        }
      }
    } catch (err) {
      console.error("Error fetching inbox data:", err);
    }
  }, [currentUserId, apiBaseUrl, activeChatId]);

  useEffect(() => {
    refreshInbox();
  }, [refreshInbox]);

  return {
    inbox,
    activeChatId,
    setActiveChatId,
    isLoading,
    refreshInbox,
  };
};
