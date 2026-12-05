import apiClient from "../../../services/apiClient";
import {
  Conversation,
  Message,
} from "../types/messaging.types";

export const getConversations = async (): Promise<Conversation[]> => {
  const response = await apiClient.get<{ conversations: Conversation[] }>(
    "/conversations"
  );

  return response.data.conversations;
};

export const getMessages = async (
  conversationId: string
): Promise<Message[]> => {
  const response = await apiClient.get<{ messages: Message[] }>(
    `/conversations/${conversationId}/messages`
  );

  return response.data.messages;
};

export const sendMessage = async (
  conversationId: string,
  content: string
): Promise<Message> => {
  const response = await apiClient.post<{ message: Message }>(
    `/conversations/${conversationId}/messages`,
    { content }
  );

  return response.data.message;
};

export const markMessagesAsRead = async (
  conversationId: string
): Promise<void> => {
  await apiClient.patch(
    `/conversations/${conversationId}/read`
  );
};