/**
 * Chat Service
 * 
 * Handles all chat-related API calls.
 */

import { api } from './apiClient';
import { API_ENDPOINTS } from '@/config/app.config';
import { Conversation, Message, ApiResponse } from '@/types';

export const chatService = {
  // Get all conversations
  getConversations: () => {
    return api.get<ApiResponse<Conversation[]>>(API_ENDPOINTS.CHAT.CONVERSATIONS);
  },

  // Get messages for a conversation
  getMessages: (conversationId: string) => {
    return api.get<ApiResponse<Message[]>>(
      API_ENDPOINTS.CHAT.MESSAGES.replace(':conversationId', conversationId)
    );
  },

  // Send a message
  sendMessage: (conversationId: string, text: string, type: 'text' | 'location' | 'image' = 'text') => {
    return api.post<ApiResponse<Message>>(
      API_ENDPOINTS.CHAT.SEND.replace(':conversationId', conversationId),
      { text, type }
    );
  },

  // Mark message as read
  markAsRead: (conversationId: string, messageId: string) => {
    return api.patch<ApiResponse>(
      `${API_ENDPOINTS.CHAT.MESSAGES.replace(':conversationId', conversationId)}/${messageId}/read`
    );
  },
};
