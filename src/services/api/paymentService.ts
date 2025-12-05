/**
 * Payment Service
 * 
 * Handles all payment-related API calls.
 */

import { api } from './apiClient';
import { API_ENDPOINTS } from '@/config/app.config';
import { Payment, Wallet, ApiResponse } from '@/types';

export const paymentService = {
  // Create payment order
  createOrder: (amount: number, type: 'ride' | 'subscription' | 'wallet_recharge', metadata?: any) => {
    return api.post<ApiResponse<{ orderId: string; amount: number }>>(
      API_ENDPOINTS.PAYMENTS.CREATE_ORDER,
      { amount, type, metadata }
    );
  },

  // Verify payment
  verifyPayment: (paymentData: {
    orderId: string;
    paymentId: string;
    signature: string;
  }) => {
    return api.post<ApiResponse<Payment>>(API_ENDPOINTS.PAYMENTS.VERIFY, paymentData);
  },

  // Get wallet details
  getWallet: () => {
    return api.get<ApiResponse<Wallet>>(API_ENDPOINTS.PAYMENTS.WALLET);
  },

  // Get transaction history
  getTransactions: (page: number = 1, limit: number = 20) => {
    return api.get<ApiResponse<Payment[]>>(
      `${API_ENDPOINTS.PAYMENTS.TRANSACTIONS}?page=${page}&limit=${limit}`
    );
  },

  // Initiate refund
  initiateRefund: (paymentId: string, reason: string) => {
    return api.post<ApiResponse>(`/payments/${paymentId}/refund`, { reason });
  },
};
