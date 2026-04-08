import type { Message } from "../../components/chat/ChatWindow";

export interface InboxChat {
  id: string;
  productId: string;
  sellerId: string;
  contactName: string;
  avatar?: string;
  productName: string;
  productImage?: string;
  lastMessage?: string;
  productDescription?: string;
}

export interface ChatSummary {
  id: string;
  buyerId: string;
  productOwner: string;
  productId: string;
  messages?: Array<{ content?: string }>;
}

export interface UserProfileResponse {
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

export interface ProductDetailsResponse {
  data?: {
    title?: string;
    description?: string;
    photos?: Array<{ path: string }>;
  };
}

export interface ChatMessageApi {
  id: string;
  content: string;
  senderId: string;
  createdAt: string;
  read?: boolean;
  type?: "TEXT" | "IMAGE" | "OFFER" | "SYSTEM";
  offerAmount?: number | null;
  offerStatus?: "PENDING" | "ACCEPTED" | "REJECTED" | null;
}

export interface IncomingSocketMessage {
  id: string;
  content: string;
  senderId: string;
  createdAt: string;
  type?: "TEXT" | "IMAGE" | "OFFER" | "SYSTEM";
  offerAmount?: number | null;
  offerStatus?: "PENDING" | "ACCEPTED" | "REJECTED" | null;
}

export interface UseInboxReturn {
  inbox: InboxChat[];
  setActiveChatId: (id: string | null) => void;
  activeChatId: string | null;
}

export interface UseChatReturn {
  messages: Message[];
  handleSendMessage: (text: string) => void;
}
