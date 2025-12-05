/**
 * RouteSync Configuration
 * 
 * Central configuration file for the entire application.
 * All environment variables and app constants are managed here.
 */

import Constants from 'expo-constants';

// Environment Variables (from .env)
const ENV = {
  API_BASE_URL: process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000/api',
  SOCKET_URL: process.env.EXPO_PUBLIC_SOCKET_URL || 'http://localhost:3000',
  GOOGLE_MAPS_API_KEY: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY || '',
  GOOGLE_WEB_CLIENT_ID: process.env.EXPO_PUBLIC_GOOGLE_WEB_CLIENT_ID || '',
  RAZORPAY_KEY_ID: process.env.EXPO_PUBLIC_RAZORPAY_KEY_ID || '',
  SENTRY_DSN: process.env.EXPO_PUBLIC_SENTRY_DSN || '',
  ONESIGNAL_APP_ID: process.env.EXPO_PUBLIC_ONESIGNAL_APP_ID || '',
};

// Feature Flags
export const FEATURES = {
  ENABLE_ADS: process.env.EXPO_PUBLIC_ENABLE_ADS === 'true',
  ENABLE_SUBSCRIPTION: process.env.EXPO_PUBLIC_ENABLE_SUBSCRIPTION === 'true',
  ENABLE_EVENTS_FEATURE: process.env.EXPO_PUBLIC_ENABLE_EVENTS_FEATURE === 'false',
  ENABLE_PACKAGE_DELIVERY: false, // Version 2.0
  ENABLE_INSURANCE: false, // Future
};

// App Configuration
export const APP_CONFIG = {
  APP_NAME: 'RouteSync',
  APP_VERSION: Constants.expoConfig?.version || '1.0.0',
  BUNDLE_ID: Constants.expoConfig?.ios?.bundleIdentifier || 'com.routesync.app',
  ...ENV,
};

// API Endpoints
export const API_ENDPOINTS = {
  // Auth
  AUTH: {
    SEND_OTP: '/auth/send-otp',
    VERIFY_OTP: '/auth/verify-otp',
    REGISTER: '/auth/register',
    REFRESH_TOKEN: '/auth/refresh',
    LOGOUT: '/auth/logout',
  },
  
  // User
  USER: {
    PROFILE: '/user/profile',
    UPDATE_PROFILE: '/user/update',
    UPLOAD_DOCUMENT: '/user/upload-document',
    VERIFY_DOCUMENT: '/user/verify-document',
  },
  
  // Rides
  RIDES: {
    SEARCH: '/rides/search',
    CREATE: '/rides/create',
    MY_RIDES: '/rides/my-rides',
    RIDE_DETAILS: '/rides/:id',
    BOOK: '/rides/:id/book',
    CANCEL: '/rides/:id/cancel',
    START: '/rides/:id/start',
    COMPLETE: '/rides/:id/complete',
    RATE: '/rides/:id/rate',
  },
  
  // Booking
  BOOKING: {
    MY_BOOKINGS: '/bookings/my-bookings',
    BOOKING_DETAILS: '/bookings/:id',
    CANCEL: '/bookings/:id/cancel',
  },
  
  // Payments
  PAYMENTS: {
    CREATE_ORDER: '/payments/create-order',
    VERIFY: '/payments/verify',
    WALLET: '/payments/wallet',
    TRANSACTIONS: '/payments/transactions',
  },
  
  // Chat
  CHAT: {
    CONVERSATIONS: '/chat/conversations',
    MESSAGES: '/chat/:conversationId/messages',
    SEND: '/chat/:conversationId/send',
  },
  
  // Notifications
  NOTIFICATIONS: {
    LIST: '/notifications',
    MARK_READ: '/notifications/:id/read',
    SETTINGS: '/notifications/settings',
  },
  
  // Emergency
  EMERGENCY: {
    SOS: '/emergency/sos',
    SHARE_TRIP: '/emergency/share-trip',
    REPORT: '/emergency/report',
  },
  
  // Subscription
  SUBSCRIPTION: {
    PLANS: '/subscription/plans',
    SUBSCRIBE: '/subscription/subscribe',
    STATUS: '/subscription/status',
  },
  
  // Events (Future)
  EVENTS: {
    LIST: '/events',
    DETAILS: '/events/:id',
    RIDES: '/events/:id/rides',
  },
};

// Socket Events
export const SOCKET_EVENTS = {
  CONNECT: 'connect',
  DISCONNECT: 'disconnect',
  RIDE_LOCATION_UPDATE: 'ride:location:update',
  RIDE_STATUS_CHANGE: 'ride:status:change',
  NEW_MESSAGE: 'chat:message:new',
  BOOKING_RECEIVED: 'booking:received',
  BOOKING_CANCELLED: 'booking:cancelled',
  DRIVER_ARRIVED: 'ride:driver:arrived',
};

// Map Configuration
export const MAP_CONFIG = {
  INITIAL_REGION: {
    latitude: 17.385044, // Hyderabad (default)
    longitude: 78.486671,
    latitudeDelta: 0.0922,
    longitudeDelta: 0.0421,
  },
  LOCATION_ACCURACY: 6, // Expo.Location.Accuracy.High
  LOCATION_UPDATE_INTERVAL: 5000, // 5 seconds
  LOCATION_UPDATE_DISTANCE: 10, // 10 meters
};

// Validation Rules
export const VALIDATION = {
  PHONE_REGEX: /^[6-9]\d{9}$/,
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  MIN_RIDE_PRICE: 10,
  MAX_RIDE_PRICE: 10000,
  MIN_SEATS: 1,
  MAX_SEATS: 7,
  MAX_UPLOAD_SIZE: 5 * 1024 * 1024, // 5MB
};

// App Constants
export const CONSTANTS = {
  VEHICLE_TYPES: ['Car', 'Bike', 'Rider'] as const,
  RIDE_STATUS: ['pending', 'active', 'completed', 'cancelled'] as const,
  BOOKING_STATUS: ['pending', 'confirmed', 'cancelled', 'completed'] as const,
  PAYMENT_METHODS: ['wallet', 'card', 'upi', 'netbanking'] as const,
  GENDER_OPTIONS: ['Male', 'Female', 'Other', 'Prefer not to say'] as const,
};

// Colors (Design System)
export const COLORS = {
  primary: '#FF4444',
  primaryDark: '#CC0000',
  primaryLight: '#FF6666',
  secondary: '#FFC107',
  background: '#FFFFFF',
  backgroundDark: '#F5F5F5',
  text: '#333333',
  textLight: '#666666',
  textMuted: '#999999',
  border: '#E0E0E0',
  success: '#4CAF50',
  error: '#F44336',
  warning: '#FF9800',
  info: '#2196F3',
  white: '#FFFFFF',
  black: '#000000',
};

// Typography
export const TYPOGRAPHY = {
  fontFamily: {
    regular: 'System',
    medium: 'System',
    bold: 'System',
  },
  fontSize: {
    xs: 10,
    sm: 12,
    md: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
  },
};

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  '2xl': 48,
};

export default APP_CONFIG;
