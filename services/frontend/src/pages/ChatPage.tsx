import { useState, useEffect, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { ChatWindow, Message } from "../components/chat/ChatWindow";
import { ChatInput } from "../components/chat/ChatInput";

export const ChatPage = () => {
  // TODO: Sustituir por el ID real de tu useAuth()
  const currentUserId = "user-1"; 
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeChatId, setActiveChatId] = useState<string>("chat-1");
  const socketRef = useRef<Socket | null>(null);

  useEffect(() => {
    // 1. Conexión WebSocket al Gateway
    socketRef.current = io("https://localhost:8443", {
      withCredentials: true,
      path: "/api/chat/socket.io", // Ajusta la ruta si Nginx la maneja distinto
    });

    const socket = socketRef.current;

    socket.on("connect", () => {
      console.log("Conectado al chat, socket ID:", socket.id);
      socket.emit("join_chat", { chatId: activeChatId });
      
      // TODO: Aquí harías el fetch inicial (GET) para cargar el historial de la DB
      // fetch(`/api/chat/messages/${activeChatId}`).then(...)
    });

    // 2. Escuchar mensajes entrantes
    socket.on("receive_message", (incomingMessage: Message) => {
      setMessages((prev) => [...prev, incomingMessage]);
      socket.emit("mark_as_read", { messageId: incomingMessage.id, chatId: activeChatId });
    });

    // 3. Actualizar a "Visto"
    socket.on("messages_read_by_other", ({ chatId }) => {
      if (chatId === activeChatId) {
        setMessages((prev) => 
          prev.map(msg => 
            msg.senderId === currentUserId ? { ...msg, status: "read" } : msg
          )
        );
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [activeChatId, currentUserId]);

  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      text,
      senderId: currentUserId,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "sent",
    };

    setMessages((prev) => [...prev, newMessage]);
    
    if (socketRef.current) {
      socketRef.current.emit("send_message", {
        chatId: activeChatId,
        message: newMessage
      });
    }
  };

  return (
    <div className="flex h-[calc(100vh-64px)] w-full overflow-hidden bg-white text-slate-800">
      
      {/* Bandeja de Entrada */}
      <div className="hidden w-1/3 max-w-sm flex-col border-r border-slate-200 md:flex">
        <div className="p-4 border-b border-slate-200"><h2 className="font-semibold">Bandeja de Entrada</h2></div>
        <div className="p-4 border-l-4 border-teal-500 bg-slate-50 cursor-pointer">
          <p className="font-medium">Carla</p>
          <p className="text-xs text-slate-500 truncate">Guantes Moto Alpinestars SP2</p>
        </div>
      </div>

      {/* Ventana Central */}
      <div className="flex flex-1 flex-col relative">
        <ChatWindow messages={messages} currentUserId={currentUserId} contactName="Carla" />
        <ChatInput onSendMessage={handleSendMessage} />
      </div>

      {/* Detalle del Producto */}
      <div className="hidden w-1/4 min-w-[280px] flex-col border-l border-slate-200 bg-slate-50 p-6 lg:flex">
        <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="h-40 w-full bg-slate-200 relative flex items-end justify-center pb-2">
             <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-rose-500 border border-rose-100 shadow-sm">Vendido</span>
          </div>
          <div className="p-4">
            <h4 className="font-semibold text-slate-800">Guantes Moto Alpinestars SP2</h4>
            <p className="mt-1 text-xl font-bold text-slate-900">35,00 €</p>
          </div>
        </div>
      </div>

    </div>
  );
};