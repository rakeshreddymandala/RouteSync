/**
 * Notification Service
 * 
 * Handles all notification-related API calls.
 */

import { api } from './apiClient';
import { API_ENDPOINTS } from '@/config/app.config';
import { Notification, ApiResponse } from '@/types';

export const notificationService = {
  // Get all notifications
  getNotifications: () => {
    return api.get<ApiResponse<Notification[]>>(API_ENDPOINTS.NOTIFICATIONS.LIST);
  },

  // Mark notification as read
  markAsRead: (notificationId: string) => {
    return api.patch<ApiResponse>(
      API_ENDPOINTS.NOTIFICATIONS.MARK_READ.replace(':id', notificationId)
    );
  },

  // Get notification settings
  getSettings: () => {
    return api.get<ApiResponse>(API_ENDPOINTS.NOTIFICATIONS.SETTINGS);
  },

  // Update notification settings
  updateSettings: (settings: any) => {
    return api.put<ApiResponse>(API_ENDPOINTS.NOTIFICATIONS.SETTINGS, settings);
  },

  // Register device for push notifications
  registerDevice: (deviceToken: string, platform: 'ios' | 'android') => {
    return api.post<ApiResponse>('/devices/register', { deviceToken, platform });
  },
};
