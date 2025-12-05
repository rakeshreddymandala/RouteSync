/**
 * Auth Service
 * 
 * Handles all authentication-related API calls.
 */

import { api } from './apiClient';
import { API_ENDPOINTS } from '@/config/app.config';
import { User, ApiResponse } from '@/types';

export const authService = {
  // Send OTP to phone number
  sendOTP: (phoneNumber: string) => {
    return api.post<ApiResponse>(API_ENDPOINTS.AUTH.SEND_OTP, { phoneNumber });
  },

  // Verify OTP
  verifyOTP: (phoneNumber: string, otp: string) => {
    return api.post<ApiResponse<{ token: string; refreshToken: string; user: User; isNewUser: boolean }>>(
      API_ENDPOINTS.AUTH.VERIFY_OTP,
      { phoneNumber, otp }
    );
  },

  // Register new user
  register: (userData: Partial<User>) => {
    return api.post<ApiResponse<{ user: User }>>(API_ENDPOINTS.AUTH.REGISTER, userData);
  },

  // Refresh access token
  refreshToken: (refreshToken: string) => {
    return api.post<ApiResponse<{ token: string }>>(API_ENDPOINTS.AUTH.REFRESH_TOKEN, { refreshToken });
  },

  // Logout
  logout: () => {
    return api.post<ApiResponse>(API_ENDPOINTS.AUTH.LOGOUT);
  },

  // Get user profile
  getProfile: () => {
    return api.get<ApiResponse<User>>(API_ENDPOINTS.USER.PROFILE);
  },

  // Update user profile
  updateProfile: (userData: Partial<User>) => {
    return api.put<ApiResponse<User>>(API_ENDPOINTS.USER.UPDATE_PROFILE, userData);
  },

  // Upload document (driver license, etc.)
  uploadDocument: (formData: FormData) => {
    return api.post<ApiResponse<{ url: string }>>(API_ENDPOINTS.USER.UPLOAD_DOCUMENT, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};
