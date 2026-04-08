import { useState, useEffect, useRef, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import type { Message } from "../../../components/chat/ChatWindow";
import type { ChatMessageApi, IncomingSocketMessage } from "../types";
import httpClient from "../../../utils/httpClient";

interface UseChatProps {
  currentUserId?: string;
  activeChatId: string | null;
}

export const useChat = ({ currentUserId, activeChatId }: UseChatProps) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const socketRef = useRef<Socket | null>(null);

  // Load chat history from API
  const loadHistory = useCallback(async () => {
    if (!currentUserId || !activeChatId) return;

    try {
      const res = await httpClient.get(`/chats/${activeChatId}/messages`);
      const data = res.data as ChatMessageApi[];

      const formattedMessages: Message[] = (Array.isArray(data) ? data : []).map(
        (msg: ChatMessageApi) => ({
          id: msg.id,
          text: msg.content,
          senderId: msg.senderId,
          time: new Date(msg.createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          status: msg.read ? "read" : "sent",
          type: msg.type,
          offerAmount: msg.offerAmount,
          offerStatus: msg.offerStatus,
        })
      );
      setMessages(formattedMessages);

      if (socketRef.current) {
        socketRef.current.emit("mark_as_read", { conversationId: activeChatId });
      }
    } catch (err) {
      console.error("Error fetching chat history:", err);
    }
  }, [currentUserId, activeChatId]);

  useEffect(() => {
    if (!currentUserId || !activeChatId) return;

    loadHistory();

    socketRef.current = io("/", {
      withCredentials: true,
      path: "/socket.io",
    });

    const socket = socketRef.current;

    socket.on("connect", () => {
      socket.emit("join_conversation", { conversationId: activeChatId });
    });

    socket.on("error_message", (err) =>
      console.error("WebSocket error received:", err)
    );

    // Receive message via Socket.io
    socket.on("new_message", (incomingMsg: IncomingSocketMessage) => {
      const formattedMsg: Message = {
        id: incomingMsg.id,
        text: incomingMsg.content,
        senderId: incomingMsg.senderId,
        time: new Date(incomingMsg.createdAt).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        status: "sent",
        type: incomingMsg.type,
        offerAmount: incomingMsg.offerAmount,
        offerStatus: incomingMsg.offerStatus,
      };

      setMessages((prev) => {
        // Optimistic UI update check
        if (formattedMsg.senderId === currentUserId) {
          const isOptimisticMessage = prev.find(
            (m) => m.text === formattedMsg.text && m.id.length > 15 // Check if ID is not a timestamp
          );

          if (isOptimisticMessage) {
            return prev.map((m) =>
              m.id === isOptimisticMessage.id ? formattedMsg : m
            );
          }
        }
        return [...prev, formattedMsg];
      });

      if (incomingMsg.senderId !== currentUserId) {
        socket.emit("mark_as_read", { conversationId: activeChatId });
      }
    });

    socket.on("message_read", ({ by }) => {
      if (by !== currentUserId) {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.senderId === currentUserId ? { ...msg, status: "read" } : msg
          )
        );
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [activeChatId, currentUserId, loadHistory]);

  // Updated to support Offers and System messages
  const handleSendMessage = useCallback(
    (text: string, type: "TEXT" | "SYSTEM" | "OFFER" = "TEXT", amount?: number) => {
      if (!currentUserId || !activeChatId) return;

      // Local optimistic message
      const localMessage: Message = {
        id: Date.now().toString(),
        text,
        senderId: currentUserId,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        status: "sent",
        type: type,
        offerAmount: amount,
        offerStatus: type === "OFFER" ? "PENDING" : undefined
      };

      setMessages((prev) => [...prev, localMessage]);

      if (socketRef.current) {
        // SEND ALL DATA TO SOCKET
        socketRef.current.emit("send_message", {
          conversationId: activeChatId,
          content: text,
          type: type,
          offerAmount: amount,
        });
      } else {
        console.error("Socket is not connected. Message dispatch failed.");
      }
    },
    [currentUserId, activeChatId]
  );

  return {
    messages,
    handleSendMessage,
  };
};