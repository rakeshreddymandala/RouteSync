/**
 * Secure Storage Utility
 * 
 * Wrapper around Expo SecureStore for sensitive data storage.
 */

import * as SecureStore from 'expo-secure-store';
import { logger } from './logger';

export const secureStorage = {
  // Save item
  async setItem(key: string, value: string): Promise<void> {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      logger.error(`SecureStorage setItem error for key ${key}:`, error);
      throw error;
    }
  },

  // Get item
  async getItem(key: string): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(key);
    } catch (error) {
      logger.error(`SecureStorage getItem error for key ${key}:`, error);
      return null;
    }
  },

  // Remove item
  async removeItem(key: string): Promise<void> {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      logger.error(`SecureStorage removeItem error for key ${key}:`, error);
      throw error;
    }
  },

  // Clear all items (use with caution)
  async clear(): Promise<void> {
    try {
      // SecureStore doesn't have a clear all method
      // You need to manually track and remove known keys
      const keys = ['token', 'refreshToken'];
      await Promise.all(keys.map((key) => this.removeItem(key)));
    } catch (error) {
      logger.error('SecureStorage clear error:', error);
      throw error;
    }
  },
};
