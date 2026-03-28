import { useState, useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { ChatWindow, type Message } from "../components/chat/ChatWindow";
import { ChatInput } from "../components/chat/ChatInput";
import { useAuth } from "../contexts/AuthContext";
import httpClient from "../utils/httpClient";

interface InboxChat {
  id: string;
  contactName: string;
  avatar?: string;
  productName: string;
  productImage?: string;
  lastMessage?: string;
  productDescription?: string;
}

interface ChatSummary {
  id: string;
  buyerId: string;
  productOwner: string;
  productId: string;
  messages?: Array<{ content?: string }>;
}

interface UserProfileResponse {
  user?: {
    name?: string;
    last_names?: string;
    avatar_url?: string;
    avatarUrl?: string;
    avatar?: string;
  };
  data?: {
    name?: string;
    last_names?: string;
    avatar_url?: string;
    avatarUrl?: string;
    avatar?: string;
  };
  name?: string;
  last_names?: string;
  avatar_url?: string;
  avatarUrl?: string;
  avatar?: string;
}

interface ProductDetailsResponse {
  data?: {
    title?: string;
    description?: string;
    photos?: Array<{ path: string }>;
  };
}

interface ChatMessageApi {
  id: string;
  content: string;
  senderId: string;
  createdAt: string;
  read?: boolean;
}

interface IncomingSocketMessage {
  id: string;
  content: string;
  senderId: string;
  createdAt: string;
}

export const ChatPage = () => {
  const { user, isLoading, isAuthenticated } = useAuth();
  const currentUserId = user?.id;

  const [inbox, setInbox] = useState<InboxChat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);
  const socketRef = useRef<Socket | null>(null);

  // 1. Load inbox, user data, and catalog data
  useEffect(() => {
    if (!currentUserId) return;
    
    const loadInbox = async () => {
      try {
        const res = await httpClient.get("/chats");
        const data = res.data as ChatSummary[];
        
        if (Array.isArray(data)) {
          const formattedInbox = await Promise.all(data.map(async (chat: ChatSummary) => {
            const otherUserId = chat.buyerId === currentUserId ? chat.productOwner : chat.buyerId;
            
            // Default UI texts in Spanish
            let contactName = chat.buyerId === currentUserId ? "Vendedor" : "Comprador";
            let avatar = undefined;
            let productName = `Producto ID: ${chat.productId}`;
            let productImage = undefined;
            let productDescription = "Sin descripción";

            // Fetch user data from Auth service
            try {
              const userRes = await httpClient.get(`/auth/user/${otherUserId}`);
              const userResponse = userRes.data as UserProfileResponse;
              const userData = userResponse.user || userResponse.data || userResponse; 
              
              if (userData) {
                contactName = userData.name ? `${userData.name} ${userData.last_names || ''}`.trim() : contactName;
                const rawAvatar = userData.avatar_url || userData.avatarUrl || userData.avatar;
                if (rawAvatar) {
                  if (rawAvatar.startsWith('http')) {
                    avatar = rawAvatar;
                  } else if (rawAvatar.startsWith('/api/media')) {
                    avatar = `https://localhost:8443${rawAvatar}`;
                  } else {
                    const cleanPath = rawAvatar.startsWith('/') ? rawAvatar.slice(1) : rawAvatar;
                    avatar = `https://localhost:8443/api/media/${cleanPath}`;
                  }
                }
              }
            } catch {
              console.warn("Failed to load user profile for ID:", otherUserId);
            }

            // Fetch product data from Catalog service
            try {
              const productRes = await httpClient.get(`/catalog/listings/${chat.productId}`);
              const productData = (productRes.data as ProductDetailsResponse).data;
              
              if (productData) {
                productName = productData.title || productName;
                productDescription = productData.description || productDescription;
                
                if (productData.photos && Array.isArray(productData.photos) && productData.photos.length > 0) {
                  const rawPath = productData.photos[0].path;
                  
                  if (rawPath.startsWith('http')) {
                    productImage = rawPath;
                  } else if (rawPath.startsWith('/api/media')) {
                    productImage = `https://localhost:8443${rawPath}`;
                  } else {
                    const cleanPath = rawPath.startsWith('/') ? rawPath.slice(1) : rawPath;
                    productImage = `https://localhost:8443/api/media/${cleanPath}`;
                  }
                }
              }
            } catch {
              console.warn("Failed to load product details for ID:", chat.productId);
            }

            return {
              id: chat.id,
              contactName,
              avatar,
              productName,
              productImage,
              productDescription,
              lastMessage: chat.messages && chat.messages.length > 0 ? chat.messages[0].content : "Sin mensajes",
            };
          }));
          
          setInbox(formattedInbox);
          if (formattedInbox.length > 0 && !activeChatId) {
            setActiveChatId(formattedInbox[0].id);
          }
        }
      } catch (err) {
        console.error("Error fetching inbox data:", err);
      }
    };
    loadInbox();
  }, [currentUserId, activeChatId]);

  // 2. Load chat history and establish Socket.IO connection
  useEffect(() => {
    if (!currentUserId || !activeChatId) return;
    
    const loadHistory = async () => {
      try {
        const res = await httpClient.get(`/chats/${activeChatId}/messages`);
        const data = res.data as ChatMessageApi[];

        const formattedMessages: Message[] = (Array.isArray(data) ? data : []).map((msg: ChatMessageApi) => ({
          id: msg.id,
          text: msg.content,
          senderId: msg.senderId,
          time: new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          status: msg.read ? "read" : "sent",
        }));
        setMessages(formattedMessages);
        
        if (socketRef.current) {
           socketRef.current.emit("mark_as_read", { conversationId: activeChatId });
        }
      } catch (err) {
        console.error("Error fetching chat history:", err);
      }
    };

    loadHistory();

    // Initialize WebSocket connection
    socketRef.current = io("/", {
      withCredentials: true,
      path: "/socket.io",
    });

    const socket = socketRef.current;

    socket.on("connect", () => {
      socket.emit("join_conversation", { conversationId: activeChatId });
    });

    socket.on("error_message", (err) => console.error("WebSocket error received:", err));

    // Listen for incoming messages
    socket.on("new_message", (incomingMsg: IncomingSocketMessage) => {
      const formattedMsg: Message = {
        id: incomingMsg.id,
        text: incomingMsg.content,
        senderId: incomingMsg.senderId,
        time: new Date(incomingMsg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        status: "sent"
      };
      
      setMessages((prev) => {
        // Prevent duplicate rendering for the sender's optimistic UI update
        if (formattedMsg.senderId === currentUserId) {
          const isOptimisticMessage = prev.find(m => m.text === formattedMsg.text && m.id !== formattedMsg.id);
          
          if (isOptimisticMessage) {
            return prev.map(m => m.id === isOptimisticMessage.id ? formattedMsg : m);
          }
        }
        return [...prev, formattedMsg];
      });

      // Mark incoming messages as read
      if (incomingMsg.senderId !== currentUserId) {
         socket.emit("mark_as_read", { conversationId: activeChatId });
      }
    });

    // Update message status to read
    socket.on("message_read", ({ by }) => {
      if (by !== currentUserId) {
        setMessages((prev) =>
          prev.map(msg => msg.senderId === currentUserId ? { ...msg, status: "read" } : msg)
        );
      }
    });

    // Cleanup on unmount or chat change
    return () => {
      socket.disconnect();
    };
  }, [activeChatId, currentUserId]);

  const handleSendMessage = async (text: string) => {
    if (!currentUserId || !activeChatId) return;

    // Optimistic UI update
    const localMessages: Message = {
      id: Date.now().toString(),
      text,
      senderId: currentUserId,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "sent",
    };

    setMessages((prev) => [...prev, localMessages]);
    
    if (socketRef.current) {
      socketRef.current.emit("send_message", {
        conversationId: activeChatId,
        content: text,
        type: "TEXT", 
      });
    } else {
      console.error("Socket is not connected. Message dispatch failed.");
    }
  };

  if (isLoading)
    return  <div className="flex h-[calc(100vh-64px)] items-center justify-center bg-slate-50"><p className="text-slate-500">Cargando usuario...</p></div>;
  if (!isAuthenticated || !currentUserId)
    return <div className="flex h-[calc(100vh-64px)] items-center justify-center bg-slate-50"><p className="text-rose-500">Necesitas iniciar sesión</p></div>;

  const activeChatDetails = inbox.find(c => c.id === activeChatId);

  return (
    <div className="flex h-[calc(100vh-64px)] w-full overflow-hidden bg-white text-slate-800">
      
      {/* Sidebar: Inbox List */}
      <div className="hidden w-1/3 max-w-sm flex-col border-r border-slate-200 md:flex">
        <div className="p-4 border-b border-slate-200"><h2 className="font-semibold">Inbox</h2></div>
        <div className="flex-1 overflow-y-auto">
          {inbox.length === 0 ? (
            <p className="p-4 text-sm text-slate-400 text-center mt-4">No tienes conversaciones</p>
          ): (inbox.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setActiveChatId(chat.id)}
              className={`p-4 border-l-4 cursor-pointer transition flex gap-3
                ${activeChatId === chat.id ? "border-teal-500 bg-slate-50": "border-transparent hover:bg-slate-50"}`}
            >
              {/* User Avatar */}
              <div className="w-14 h-14 rounded-full bg-slate-200 flex-shrink-0 overflow-hidden flex items-center justify-center relative shadow-sm border border-slate-100">
                
                {/* Fallback initial character */}
                <span className="text-slate-500 font-bold text-xl absolute">
                  {chat.contactName.charAt(0).toUpperCase()}
                </span>
                
                {/* User image (hides on error to reveal fallback) */}
                {chat.avatar && (
                  <img 
                    src={chat.avatar} 
                    alt={chat.contactName} 
                    className="w-full h-full object-cover relative z-10" 
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                )}
              </div>
              
              <div className="flex-1 min-w-0 flex flex-col justify-center">
                <p className="font-medium text-sm truncate">{chat.contactName}</p>
                <p className="text-xs text-slate-500 font-semibold truncate">{chat.productName}</p>
                {chat.lastMessage && <p className="text-xs text-slate-400 truncate mt-0.5">{chat.lastMessage}</p>}
              </div>
          </div>
          ))
        )}
        </div>
      </div>

      {/* Main Area: Chat Window */}
      <div className="flex flex-1 flex-col relative">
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

      {/* Sidebar: Product Details */}
      <div className="hidden w-1/4 min-w-[280px] flex-col border-l border-slate-200 bg-slate-50 p-6 lg:flex">
        {activeChatDetails ? (
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            <div className="h-48 w-full bg-slate-100 relative flex items-center justify-center overflow-hidden">
              {activeChatDetails.productImage ? (
                <img src={activeChatDetails.productImage} alt={activeChatDetails.productName} className="w-full h-full object-cover" />
              ) : (
                <span className="text-slate-300 text-sm">Sin imagen</span>
              )}
            </div>
            <div className="p-5">
              <h4 className="font-bold text-slate-800 text-lg mb-2">
                {activeChatDetails.productName}
              </h4>
              <p className="text-sm text-slate-500 line-clamp-4">
                {activeChatDetails.productDescription}
              </p>
            </div>
          </div>
          
        ) : null}
      </div>

    </div>
  );
};