import { useEffect, useRef } from "react";
import { MessageStatus, type StatusType } from "./MessageStatus";

export interface Message {
  id: string;
  text: string;
  senderId: string;
  time: string;
  status: StatusType;
}

interface Props {
  messages: Message[];
  currentUserId: string;
  contactName: string;
}

export const ChatWindow = ({ messages, currentUserId, contactName }: Props) => {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-1 flex-col bg-background-soft">
      <div className="flex items-center gap-3 border-b border-slate-200 bg-white p-4 shadow-sm z-10">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-200 font-bold text-slate-600">
          {contactName.charAt(0)}
        </div>
        <h3 className="font-semibold text-slate-800">{contactName}</h3>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => {
          const isMine = msg.senderId === currentUserId;
          return (
            <div key={msg.id} className={`flex ${isMine ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[75%] rounded-2xl p-3 text-sm shadow-sm border 
                  ${isMine 
                    ? "rounded-tr-none bg-teal-50 border-teal-100 text-slate-800" 
                    : "rounded-tl-none bg-white border-slate-200 text-slate-800"
                  }`}
              >
                <p>{msg.text}</p>
                <div className={`mt-1 flex items-center gap-1 text-[10px] ${isMine ? "justify-end text-teal-600" : "justify-end text-slate-400"}`}>
                  <span>{msg.time}</span>
                  {isMine && <MessageStatus status={msg.status} />}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>
    </div>
  );
};