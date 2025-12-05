/**
 * Global Type Definitions for RouteSync
 * 
 * Centralized type definitions used across the application.
 * Add new types here as features grow.
 */

// User Types
export interface User {
  id: string;
  phoneNumber: string;
  email?: string;
  name: string;
  profilePicture?: string;
  gender?: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  dateOfBirth?: string;
  isVerified: boolean;
  rating: number;
  totalRides: number;
  totalRidesOffered: number;
  subscriptionStatus: 'free' | 'premium' | 'expired';
  subscriptionExpiry?: string;
  walletBalance: number;
  preferences: UserPreferences;
  emergencyContacts: EmergencyContact[];
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  music?: 'yes' | 'no' | 'no-preference';
  smoking?: 'yes' | 'no' | 'no-preference';
  pets?: 'yes' | 'no' | 'no-preference';
  chattiness?: 'chatty' | 'quiet' | 'no-preference';
  ac?: 'yes' | 'no' | 'no-preference';
}

export interface EmergencyContact {
  name: string;
  phoneNumber: string;
  relation: string;
}

// Ride Types
export interface Ride {
  id: string;
  driverId: string;
  driver: User;
  origin: Location;
  destination: Location;
  intermediateStops?: Location[];
  departureTime: string;
  arrivalTime?: string;
  vehicleType: 'Car' | 'Bike' | 'Rider';
  vehicleModel?: string;
  vehicleNumber?: string;
  vehicleColor?: string;
  availableSeats: number;
  totalSeats: number;
  pricePerSeat: number;
  status: 'pending' | 'active' | 'completed' | 'cancelled';
  preferences: UserPreferences;
  currentLocation?: Coordinates;
  route?: Coordinates[];
  distance: number; // in km
  duration: number; // in minutes
  isRecurring: boolean;
  recurringDays?: string[];
  bookings: Booking[];
  ratings: Rating[];
  averageRating: number;
  createdAt: string;
  updatedAt: string;
}

export interface Location {
  address: string;
  coordinates: Coordinates;
  placeId?: string;
  city?: string;
  state?: string;
  country?: string;
}

export interface Coordinates {
  latitude: number;
  longitude: number;
}

// Booking Types
export interface Booking {
  id: string;
  rideId: string;
  ride: Ride;
  passengerId: string;
  passenger: User;
  seatsBooked: number;
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  pickupLocation: Location;
  dropoffLocation: Location;
  pickupTime: string;
  dropoffTime?: string;
  cancellationReason?: string;
  createdAt: string;
  updatedAt: string;
}

// Payment Types
export interface Payment {
  id: string;
  userId: string;
  bookingId?: string;
  amount: number;
  type: 'ride' | 'subscription' | 'wallet_recharge';
  method: 'wallet' | 'card' | 'upi' | 'netbanking';
  status: 'pending' | 'success' | 'failed' | 'refunded';
  transactionId?: string;
  gatewayOrderId?: string;
  gatewayPaymentId?: string;
  gatewaySignature?: string;
  metadata?: Record<string, any>;
  createdAt: string;
  updatedAt: string;
}

export interface Wallet {
  balance: number;
  currency: string;
  transactions: WalletTransaction[];
}

export interface WalletTransaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  referenceId?: string;
  balanceAfter: number;
  createdAt: string;
}

// Rating & Review Types
export interface Rating {
  id: string;
  rideId: string;
  fromUserId: string;
  toUserId: string;
  rating: number; // 1-5
  review?: string;
  tags?: string[];
  createdAt: string;
}

// Chat Types
export interface Conversation {
  id: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount: number;
  rideId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderId: string;
  text: string;
  type: 'text' | 'location' | 'image' | 'system';
  metadata?: Record<string, any>;
  isRead: boolean;
  createdAt: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: 'ride' | 'booking' | 'payment' | 'promotion' | 'system';
  title: string;
  body: string;
  data?: Record<string, any>;
  isRead: boolean;
  actionUrl?: string;
  createdAt: string;
}

// Subscription Types
export interface Subscription {
  id: string;
  userId: string;
  planId: string;
  plan: SubscriptionPlan;
  status: 'active' | 'expired' | 'cancelled';
  startDate: string;
  endDate: string;
  autoRenew: boolean;
  paymentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // days
  features: string[];
  isActive: boolean;
}

// Emergency Types
export interface EmergencyAlert {
  id: string;
  userId: string;
  rideId?: string;
  location: Coordinates;
  type: 'sos' | 'accident' | 'harassment' | 'other';
  description?: string;
  status: 'active' | 'resolved';
  createdAt: string;
}

// Events Types (Future Feature)
export interface Event {
  id: string;
  title: string;
  description: string;
  location: Location;
  startTime: string;
  endTime: string;
  image?: string;
  category: string;
  organizer: string;
  availableRides?: Ride[];
  createdAt: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: ApiError;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface RideSearchForm {
  origin: Location | null;
  destination: Location | null;
  date: Date;
  seats: number;
  vehicleType?: 'Car' | 'Bike' | 'Rider';
}

export interface CreateRideForm {
  origin: Location;
  destination: Location;
  intermediateStops?: Location[];
  departureTime: Date;
  vehicleType: 'Car' | 'Bike' | 'Rider';
  vehicleModel?: string;
  vehicleNumber?: string;
  vehicleColor?: string;
  availableSeats: number;
  pricePerSeat: number;
  preferences: UserPreferences;
  isRecurring: boolean;
  recurringDays?: string[];
}

export interface ProfileUpdateForm {
  name: string;
  email?: string;
  gender?: 'Male' | 'Female' | 'Other' | 'Prefer not to say';
  dateOfBirth?: Date;
  profilePicture?: string;
}

// Navigation Types
export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
};

export type AuthStackParamList = {
  Login: undefined;
  OTPVerification: { phoneNumber: string };
  Registration: { phoneNumber: string };
};

export type MainTabParamList = {
  Home: undefined;
  MyRides: undefined;
  Messages: undefined;
  Profile: undefined;
  Events: undefined; // Future
};

export type HomeStackParamList = {
  HomeScreen: undefined;
  SearchRides: { search?: RideSearchForm };
  RideDetails: { rideId: string };
  BookRide: { rideId: string };
  CreateRide: undefined;
  RideTracking: { rideId: string; bookingId?: string };
  RatingScreen: { rideId: string; userId: string };
};

export type ProfileStackParamList = {
  ProfileScreen: undefined;
  EditProfile: undefined;
  RideHistory: undefined;
  Wallet: undefined;
  Subscription: undefined;
  Settings: undefined;
  EmergencyContacts: undefined;
  HelpSupport: undefined;
};

// Redux State Types
export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

export interface RideState {
  searchResults: Ride[];
  myRides: Ride[];
  myBookings: Booking[];
  currentRide: Ride | null;
  isLoading: boolean;
  error: string | null;
}

export interface ChatState {
  conversations: Conversation[];
  currentConversation: Conversation | null;
  messages: Record<string, Message[]>;
  isLoading: boolean;
  error: string | null;
}

export interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  isLoading: boolean;
}

export interface AppState {
  isOnboarded: boolean;
  currentLocation: Coordinates | null;
  locationPermission: 'granted' | 'denied' | 'undetermined';
  notificationPermission: 'granted' | 'denied' | 'undetermined';
  isConnected: boolean;
  theme: 'light' | 'dark';
}

// Utility Types
export type VehicleType = 'Car' | 'Bike' | 'Rider';
export type RideStatus = 'pending' | 'active' | 'completed' | 'cancelled';
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';
export type PaymentMethod = 'wallet' | 'card' | 'upi' | 'netbanking';
