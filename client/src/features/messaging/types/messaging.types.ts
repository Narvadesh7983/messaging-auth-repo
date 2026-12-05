import { User } from "../../auth/types/auth.types";

export interface Message {
  _id: string;
  conversation: string;
  sender: User;
  content: string;
  sentAt: string;
  receivedAt: string | null;
  readAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface Conversation {
  _id: string;
  participants: User[];
  otherUser?: User | null;
  latestMessage?: Message | null;
  unreadCount?: number;
  updatedAt: string;
}