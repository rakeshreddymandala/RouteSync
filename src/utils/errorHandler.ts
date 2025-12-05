/**
 * Error Handler Utility
 * 
 * Centralized error handling and user-friendly error messages.
 */

import { logger } from './logger';
import Toast from 'react-native-toast-message';

export interface AppError {
  code: string;
  message: string;
  originalError?: any;
  userMessage?: string;
}

// Error codes
export const ERROR_CODES = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  AUTH_ERROR: 'AUTH_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  SERVER_ERROR: 'SERVER_ERROR',
  PERMISSION_DENIED: 'PERMISSION_DENIED',
  UNKNOWN_ERROR: 'UNKNOWN_ERROR',
};

// User-friendly error messages
const ERROR_MESSAGES: Record<string, string> = {
  [ERROR_CODES.NETWORK_ERROR]: 'No internet connection. Please check your network.',
  [ERROR_CODES.AUTH_ERROR]: 'Authentication failed. Please login again.',
  [ERROR_CODES.VALIDATION_ERROR]: 'Please check your input and try again.',
  [ERROR_CODES.NOT_FOUND]: 'The requested resource was not found.',
  [ERROR_CODES.SERVER_ERROR]: 'Something went wrong on our end. Please try again later.',
  [ERROR_CODES.PERMISSION_DENIED]: 'You don\'t have permission to perform this action.',
  [ERROR_CODES.UNKNOWN_ERROR]: 'An unexpected error occurred.',
};

class ErrorHandler {
  handle(error: any, showToast: boolean = true): AppError {
    logger.error('Error handled:', error);

    const appError = this.parseError(error);

    if (showToast) {
      this.showErrorToast(appError);
    }

    return appError;
  }

  private parseError(error: any): AppError {
    // Network errors
    if (!error.response && error.request) {
      return {
        code: ERROR_CODES.NETWORK_ERROR,
        message: ERROR_MESSAGES[ERROR_CODES.NETWORK_ERROR],
        originalError: error,
      };
    }

    // HTTP errors
    if (error.response) {
      const status = error.response.status;
      
      if (status === 401 || status === 403) {
        return {
          code: ERROR_CODES.AUTH_ERROR,
          message: error.response.data?.message || ERROR_MESSAGES[ERROR_CODES.AUTH_ERROR],
          originalError: error,
        };
      }

      if (status === 404) {
        return {
          code: ERROR_CODES.NOT_FOUND,
          message: error.response.data?.message || ERROR_MESSAGES[ERROR_CODES.NOT_FOUND],
          originalError: error,
        };
      }

      if (status === 422 || status === 400) {
        return {
          code: ERROR_CODES.VALIDATION_ERROR,
          message: error.response.data?.message || ERROR_MESSAGES[ERROR_CODES.VALIDATION_ERROR],
          originalError: error,
        };
      }

      if (status >= 500) {
        return {
          code: ERROR_CODES.SERVER_ERROR,
          message: ERROR_MESSAGES[ERROR_CODES.SERVER_ERROR],
          originalError: error,
        };
      }
    }

    // Default unknown error
    return {
      code: ERROR_CODES.UNKNOWN_ERROR,
      message: error.message || ERROR_MESSAGES[ERROR_CODES.UNKNOWN_ERROR],
      originalError: error,
    };
  }

  private showErrorToast(error: AppError) {
    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: error.message,
      position: 'top',
      visibilityTime: 4000,
    });
  }

  showSuccess(message: string) {
    Toast.show({
      type: 'success',
      text1: 'Success',
      text2: message,
      position: 'top',
      visibilityTime: 3000,
    });
  }

  showInfo(message: string) {
    Toast.show({
      type: 'info',
      text1: 'Info',
      text2: message,
      position: 'top',
      visibilityTime: 3000,
    });
  }
}

export const errorHandler = new ErrorHandler();
