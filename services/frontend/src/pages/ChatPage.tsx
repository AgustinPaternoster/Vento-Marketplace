import { useState, useEffect, useRef, use } from "react";
import { io, Socket } from "socket.io-client";
import { ChatWindow, type Message } from "../components/chat/ChatWindow";
import { ChatInput } from "../components/chat/ChatInput";
import { useAuth } from "../contexts/AuthContext";

interface InboxChat {
  id: string;
  contactName: string;
  productName: string;
  lastMessage?: string;
  productImage?: string;
}

export const ChatPage = () => {
  const { user, isLoading, isAuthenticated } = useAuth();
  const currentUserId = user?.id; 
  
  const [inbox, setInbox] = useState<InboxChat[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null >(null);
  const socketRef = useRef<Socket | null>(null);

  //load inbox
  useEffect(() => {
    if (!currentUserId)
      return ;
    const loadInbox = async () => {
      try {
        const res = await fetch("https://localhost:8443/api/chat/inbox", {credentials: "include"});
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        if (Array.isArray(data)) {
          setInbox(data);
          if (data.length > 0 && !activeChatId) {
            setActiveChatId(data[0].id);
          }
        } else if (data && Array.isArray(data.data)) {
          setInbox(data.data);
          if (data.data.length > 0 && !activeChatId) {
            setActiveChatId(data.data[0].id);
          }
        } else {
           console.error("Estructura de inbox no reconocida:", data);
           setInbox([]); 
        }
      } catch (err) {
        console.error("Error charging inbox: ", err);
      }
    };
    loadInbox();
  }, [currentUserId, activeChatId]);

  //load history and connect with socket
  useEffect(() => {
    if (!currentUserId || !activeChatId)
      return ;
    
    //Get history from http request
    const loadHistory = async () => {
      try {
        const res = await fetch(`https://localhost:8443/api/chat/messages/${activeChatId}`, {credentials:"include"});
        const data = await res.json();
        setMessages(data);
      } catch (err) {
        console.error("Error loading history: ", err);
      }
    };

    loadHistory();

    // Connected WebSocket to Gateway
    socketRef.current = io("https://localhost:8443", {
      withCredentials: true,
      path: "/api/chat/socket.io",
    });

    const socket = socketRef.current;

    socket.on("connect", () => {
      console.log("Connecting with chat: ", socket.id);
      socket.emit("join_chat", { chatId: activeChatId });
    });

    // Listening new messages
    socket.on("receive_message", (incomingMessage: Message) => {
      setMessages((prev) => [...prev, incomingMessage]);
      socket.emit("mark_as_read", { messageId: incomingMessage.id, chatId: activeChatId });
    });

    // 3. Update "Double Check"
    socket.on("messages_read_by_other", ({ chatId }) => {
      if (chatId === activeChatId) {
        setMessages((prev) => 
          prev.map(msg => msg.senderId === currentUserId ? { ...msg, status: "read" } : msg)
        );
      }
    });
    //clean and change chat
    return () => {
      socket.disconnect();
    };
  }, [activeChatId, currentUserId]);

  const handleSendMessage = (text: string) => {
    if (!currentUserId || !activeChatId)
      return;

    const newMessage: Message = {
      id: Date.now().toString(), //UUID
      text,
      senderId: currentUserId,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: "sent",
    };

    setMessages((prev) => [...prev, newMessage]); //Update UI
    
    if (socketRef.current) {
      socketRef.current.emit("send_message", {
        chatId: activeChatId,
        message: newMessage
      });
    }
  };

  if (isLoading)
    return  <div className="flex h-[calc(100vh-64px)] items-center justify-center bg-slate-50"><p className="text-slate-500">Loading user...</p></div>;
  if (!isAuthenticated || !currentUserId)
    return <div className="flex h-[calc(100vh-64px)] items-center justify-center bg-slate-50"><p className="text-rose-500">You need sign up</p></div>;

  return (
    <div className="flex h-[calc(100vh-64px)] w-full overflow-hidden bg-white text-slate-800">
      
      {/* Inbox */}
      <div className="hidden w-1/3 max-w-sm flex-col border-r border-slate-200 md:flex">
        <div className="p-4 border-b border-slate-200"><h2 className="font-semibold">Inbox</h2></div>
        <div className="flex-1 overflow-y-auto">
          {inbox.length === 0 ? (
            <p className="p-4 text-sm text-slate-400 text-center mt-4">Don't have any conversation</p>
          ): (inbox.map((chat) => (
            <div
              key={chat.id}
              onClick={() => setActiveChatId(chat.id)}
              className={`p-4 border-l-4 cursor-pointer transition 
                ${activeChatId === chat.id ? "border-teal-500 bg-stale-50": "border-transparent hover:bg-slate-50"}`}
            >
              <div className="flex justify-between items-center mb-1">
                <p className="font-medium">{chat.contactName}</p>
              </div>
              <p className="text-xs text-slate-500 truncate">{chat.productName}</p>
              {chat.lastMessage && <p className="text-xs text.slate-500 truncate mt-1">{chat.lastMessage}</p>}
          </div> 
          ))
        )}
        </div>
      </div>

      {/* Center Windows: Chat */}
      <div className="flex flex-1 flex-col relative">
        {activeChatId ? (
          <>
            <ChatWindow
            messages={messages}
            currentUserId="currentUserId"
            contactName={inbox.find(c => c.id === activeChatId)?.contactName || "User"}
            />
            <ChatInput onSendMessage={handleSendMessage} />
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-slate-400">
            Select one conversation </div>
        )}
      </div>

      {/* Details */}
      <div className="hidden w-1/4 min-w-[280px] flex-col border-l border-slate-200 bg-slate-50 p-6 lg:flex">
        {activeChatId ? (
          <div className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-sm">
            <div className="h-40 w-full bg-slate-200 relative flex items-end justify-center pb-2">
              {/*check img*/}
            </div>
          <div className="p-4">
            <h4 className="font-semibold text-slate-800">
              {inbox.find(c => c.id === activeChatId)?.productName || "product"}
            </h4>
            </div>
          </div>
        ) : null}
      </div>

    </div>
  );
};