# RouteSync - Complete System Design Documentation

## 📋 Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [Folder Structure](#folder-structure)
4. [Tech Stack](#tech-stack)
5. [Navigation Flow](#navigation-flow)
6. [State Management](#state-management)
7. [API Integration](#api-integration)
8. [Real-time Features](#real-time-features)
9. [Error Handling](#error-handling)
10. [Feature Implementation Guide](#feature-implementation-guide)
11. [Development Workflow](#development-workflow)
12. [Troubleshooting](#troubleshooting)

---

## Overview

RouteSync is a cross-platform (iOS & Android) carpooling application built with **Expo (React Native)**. The app allows users to both offer and book rides, with features like real-time tracking, in-app chat, payments, and subscriptions.

### Key Features
- ✅ Phone OTP Authentication
- ✅ Offer & Find Rides (Carpooling)
- ✅ Real-time Ride Tracking with GPS
- ✅ In-app Chat & Calling
- ✅ Payment Integration (Wallet, Cards, UPI)
- ✅ Subscription Plans
- ✅ Ratings & Reviews
- ✅ Emergency SOS & Trip Sharing
- 🚧 Events Integration (Future)
- 🚧 Package Delivery (Version 2.0)

---

## Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        React Native App                       │
│                         (Expo Framework)                      │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │  Navigation  │  │ State Mgmt   │  │  Components  │      │
│  │ (React Nav)  │  │ (Redux)      │  │  (UI Layer)  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │ API Services │  │ Socket.io    │  │   Utilities  │      │
│  │ (Axios)      │  │ (Real-time)  │  │  (Helpers)   │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
└─────────────────────────────────────────────────────────────┘
                             ↓↑
┌─────────────────────────────────────────────────────────────┐
│                      Backend Services                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   REST API   │  │   WebSocket  │  │  Push Notif  │      │
│  │  (Node.js)   │  │  (Socket.io) │  │ (OneSignal)  │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
└─────────────────────────────────────────────────────────────┘
```

---

## Folder Structure

```
RouteSync/
├── App.tsx                          # Entry point
├── app.json                         # Expo configuration
├── package.json                     # Dependencies
├── tsconfig.json                    # TypeScript config
├── babel.config.js                  # Babel config
├── .env.example                     # Environment variables template
├── assets/                          # Images, fonts, icons
│   ├── icon.png
│   ├── splash.png
│   └── adaptive-icon.png
├── docs/                            # Documentation
│   ├── features.md                  # Feature list
│   └── SYSTEM_DESIGN.md             # This file
└── src/                             # Source code
    ├── components/                  # Reusable components
    │   ├── common/                  # Buttons, inputs, cards
    │   ├── ride/                    # Ride-specific components
    │   ├── chat/                    # Chat components
    │   └── ErrorBoundary.tsx        # Error boundary
    ├── config/                      # Configuration
    │   └── app.config.ts            # App constants, API endpoints
    ├── hooks/                       # Custom React hooks
    │   ├── useLocation.ts           # Location tracking hook
    │   ├── useSocket.ts             # Socket connection hook
    │   └── usePermissions.ts        # Permission handling
    ├── navigation/                  # Navigation setup
    │   ├── RootNavigator.tsx        # Main navigator
    │   ├── AuthNavigator.tsx        # Auth flow
    │   ├── MainNavigator.tsx        # Tab navigation
    │   ├── HomeNavigator.tsx        # Home stack
    │   └── ProfileNavigator.tsx     # Profile stack
    ├── screens/                     # Screen components
    │   ├── SplashScreen.tsx
    │   ├── OnboardingScreen.tsx
    │   ├── auth/                    # Login, OTP, Registration
    │   ├── home/                    # Home, Search
    │   ├── rides/                   # Ride management screens
    │   ├── messages/                # Chat screens
    │   ├── profile/                 # Profile screens
    │   └── events/                  # Events (future)
    ├── services/                    # External services
    │   ├── api/                     # API services
    │   │   ├── apiClient.ts         # Axios configuration
    │   │   ├── authService.ts
    │   │   ├── rideService.ts
    │   │   ├── chatService.ts
    │   │   ├── notificationService.ts
    │   │   └── paymentService.ts
    │   └── socketService.ts         # Socket.io service
    ├── state/                       # Redux state management
    │   ├── store.ts                 # Redux store
    │   ├── hooks.ts                 # Typed hooks
    │   └── slices/                  # Redux slices
    │       ├── authSlice.ts
    │       ├── rideSlice.ts
    │       ├── chatSlice.ts
    │       ├── notificationSlice.ts
    │       └── appSlice.ts
    ├── types/                       # TypeScript types
    │   └── index.ts                 # All type definitions
    └── utils/                       # Utility functions
        ├── logger.ts                # Logging utility
        ├── errorHandler.ts          # Error handling
        ├── validation.ts            # Form validation
        ├── dateUtils.ts             # Date formatting
        ├── locationService.ts       # Location utilities
        └── secureStorage.ts         # Secure storage wrapper
```

---

## Tech Stack

### Core Technologies
- **Expo SDK 50**: React Native framework
- **TypeScript**: Type-safe JavaScript
- **React Navigation 6**: Navigation library

### State Management
- **Redux Toolkit**: Global state management
- **Redux Persist**: State persistence
- **React Query** (Optional): Server state caching

### API & Real-time
- **Axios**: HTTP client
- **Socket.io Client**: WebSocket communication
- **Expo Location**: GPS & location services

### UI & Components
- **React Native Gesture Handler**: Touch gestures
- **React Native Reanimated**: Animations
- **React Native Maps**: Map integration
- **React Native Toast Message**: Notifications
- **@gorhom/bottom-sheet**: Modal bottom sheets

### Storage & Security
- **Expo Secure Store**: Encrypted storage for tokens
- **AsyncStorage**: Local data persistence
- **MMKV**: Fast key-value storage

### Additional Libraries
- **date-fns**: Date manipulation
- **Zod**: Schema validation
- **React Hook Form**: Form management

---

## Navigation Flow

### Navigation Hierarchy

```
RootNavigator
├── Onboarding (First-time users)
├── Auth Stack
│   ├── Login
│   ├── OTPVerification
│   └── Registration
└── Main Tabs
    ├── Home Stack
    │   ├── HomeScreen
    │   ├── SearchRides
    │   ├── RideDetails
    │   ├── BookRide
    │   ├── CreateRide
    │   ├── RideTracking
    │   └── RatingScreen
    ├── MyRides
    ├── Messages
    ├── Events (Future)
    └── Profile Stack
        ├── ProfileScreen
        ├── EditProfile
        ├── RideHistory
        ├── Wallet
        ├── Subscription
        ├── Settings
        ├── EmergencyContacts
        └── HelpSupport
```

### Navigation Logic

1. **App Launch** → Check if onboarded → Show Onboarding (first time)
2. **Onboarding Complete** → Check authentication → Show Auth or Main
3. **Authentication** → Login → OTP → Registration (if new) → Main App
4. **Main App** → Bottom tabs with nested stack navigators

### Example: Navigate to Ride Details

```typescript
// From HomeScreen
navigation.navigate('RideDetails', { rideId: '123' });

// From a different tab (e.g., MyRides)
navigation.navigate('Home', {
  screen: 'RideDetails',
  params: { rideId: '123' },
});
```

---

## State Management

### Redux Store Structure

```typescript
{
  auth: {
    user: User | null,
    token: string | null,
    isAuthenticated: boolean,
    isLoading: boolean,
  },
  ride: {
    searchResults: Ride[],
    myRides: Ride[],
    myBookings: Booking[],
    currentRide: Ride | null,
  },
  chat: {
    conversations: Conversation[],
    messages: Record<string, Message[]>,
  },
  notification: {
    notifications: Notification[],
    unreadCount: number,
  },
  app: {
    isOnboarded: boolean,
    currentLocation: Coordinates | null,
    locationPermission: 'granted' | 'denied' | 'undetermined',
    theme: 'light' | 'dark',
  }
}
```

### Usage Example

```typescript
// In a component
import { useAppSelector, useAppDispatch } from '@/state/hooks';
import { searchRides } from '@/state/slices/rideSlice';

const MyComponent = () => {
  const dispatch = useAppDispatch();
  const { searchResults, isLoading } = useAppSelector((state) => state.ride);

  const handleSearch = async () => {
    await dispatch(searchRides(searchParams)).unwrap();
  };

  return (
    // UI code
  );
};
```

---

## API Integration

### API Client Configuration

All API calls go through a centralized Axios instance with:
- **Automatic token injection** from secure storage
- **Token refresh** on 401 errors
- **Request/Response logging** in development
- **Error transformation** for consistent error handling

### Making API Calls

```typescript
// services/api/rideService.ts
export const rideService = {
  searchRides: (params) => api.post('/rides/search', params),
  createRide: (data) => api.post('/rides/create', data),
  getRideDetails: (id) => api.get(`/rides/${id}`),
};

// In Redux slice
import { rideService } from '@/services/api/rideService';

export const searchRides = createAsyncThunk(
  'ride/search',
  async (params, { rejectWithValue }) => {
    try {
      const response = await rideService.searchRides(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);
```

### API Endpoints

All endpoints are defined in `src/config/app.config.ts`:

```typescript
export const API_ENDPOINTS = {
  AUTH: {
    SEND_OTP: '/auth/send-otp',
    VERIFY_OTP: '/auth/verify-otp',
  },
  RIDES: {
    SEARCH: '/rides/search',
    CREATE: '/rides/create',
    MY_RIDES: '/rides/my-rides',
  },
  // ... more endpoints
};
```

---

## Real-time Features

### Socket.io Integration

```typescript
// Connect socket
import { socketService } from '@/services/socketService';

// In your component or app initialization
const token = await secureStorage.getItem('token');
socketService.connect(token);

// Join ride room for live tracking
socketService.joinRideRoom(rideId);

// Emit location updates
socketService.emitRideLocationUpdate(rideId, location);

// Listen for events (handled automatically in socketService)
// - ride:location:update
// - ride:status:change
// - chat:message:new
// - booking:received
```

### Socket Events

| Event | Description | Data |
|-------|-------------|------|
| `ride:location:update` | Driver location changed | `{ rideId, location }` |
| `ride:status:change` | Ride status updated | `{ rideId, status }` |
| `chat:message:new` | New chat message | `{ conversationId, message }` |
| `booking:received` | New booking request | `{ bookingId, passenger }` |
| `driver:arrived` | Driver reached pickup | `{ rideId, location }` |

---

## Error Handling

### Error Boundary

Catches React component errors and shows fallback UI:

```tsx
<ErrorBoundary>
  <App />
</ErrorBoundary>
```

### Centralized Error Handler

```typescript
import { errorHandler } from '@/utils/errorHandler';

try {
  await someAsyncOperation();
  errorHandler.showSuccess('Operation successful!');
} catch (error) {
  errorHandler.handle(error); // Shows toast with user-friendly message
}
```

### Error Types

- **NETWORK_ERROR**: No internet connection
- **AUTH_ERROR**: Authentication failed
- **VALIDATION_ERROR**: Invalid input
- **SERVER_ERROR**: Backend error (5xx)
- **NOT_FOUND**: Resource not found (404)

---

## Feature Implementation Guide

### Adding a New Screen

1. **Create screen file**: `src/screens/feature/MyScreen.tsx`
2. **Add to navigator**: Import in appropriate navigator
3. **Add navigation type**: Update `src/types/index.ts`
4. **Implement screen**: Use existing patterns (see LoginScreen for reference)

### Adding a New API Endpoint

1. **Define endpoint**: Add to `API_ENDPOINTS` in `app.config.ts`
2. **Create service method**: Add to appropriate service file (e.g., `rideService.ts`)
3. **Create Redux thunk** (if needed): In corresponding slice
4. **Use in component**: Via `useAppDispatch` and `useAppSelector`

### Adding a New Feature Flag

1. **Add to config**: Update `FEATURES` in `app.config.ts`
2. **Conditional rendering**:
   ```typescript
   import { FEATURES } from '@/config/app.config';
   
   {FEATURES.ENABLE_EVENTS_FEATURE && (
     <Tab.Screen name="Events" component={EventsScreen} />
   )}
   ```

---

## Development Workflow

### Initial Setup

```bash
# Install dependencies
npm install

# Copy environment variables
copy .env.example .env
# Edit .env with your API keys

# Start development server
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

### Running the App

```bash
# Start Metro bundler
npm start

# Clear cache if needed
npm start -- --clear

# Run with specific device
npm run android -- --device "Device Name"
```

### Code Quality

```bash
# TypeScript check
npm run type-check

# Lint code
npm run lint

# Run tests
npm test
```

### Building for Production

```bash
# Build Android APK
eas build --platform android --profile production

# Build iOS IPA
eas build --platform ios --profile production
```

---

## Troubleshooting

### Common Issues

#### 1. **Metro bundler cache issues**
```bash
npm start -- --clear
```

#### 2. **Module resolution errors**
Check `tsconfig.json` and `babel.config.js` path aliases are synced.

#### 3. **Navigation type errors**
Ensure all screen params are defined in navigation types (`src/types/index.ts`).

#### 4. **Redux persist errors**
Clear app data/storage:
```typescript
import { persistor } from '@/state/store';
persistor.purge();
```

#### 5. **Socket connection issues**
- Check backend URL in `.env`
- Verify token is valid
- Check network connectivity

### Debugging Tips

1. **Enable logging**:
   ```typescript
   import { logger } from '@/utils/logger';
   logger.debug('Debug message', data);
   ```

2. **Redux DevTools**: Install React Native Debugger for Redux inspection

3. **Network inspection**: Use Flipper or React Native Debugger

4. **Remote debugging**: Shake device → Enable Remote JS Debugging

---

## Next Steps

### Immediate Implementation Tasks

1. ✅ **Basic Project Setup** (DONE)
2. ✅ **Navigation Structure** (DONE)
3. ✅ **State Management** (DONE)
4. ✅ **API Integration** (DONE)
5. ⏳ **Implement Screen UIs** (IN PROGRESS)
   - Complete Home screen with map
   - Search rides with filters
   - Create ride form
   - Ride details and booking flow
6. ⏳ **Implement Real-time Tracking**
   - Map integration
   - Live location updates
   - Route display
7. ⏳ **Implement Chat Feature**
   - Conversation list
   - Chat UI
   - Real-time messages
8. ⏳ **Payment Integration**
   - Razorpay/Stripe setup
   - Wallet implementation
   - Transaction history
9. ⏳ **Push Notifications**
   - OneSignal setup
   - Notification handling
10. ⏳ **Testing & Polish**
    - Unit tests
    - Integration tests
    - UI/UX improvements

### Future Enhancements (Version 2.0+)

- Events integration
- Package delivery
- Insurance integration
- Advanced AI matching
- Multi-modal transportation

---

## Support & Contributions

For questions or issues:
1. Check this documentation first
2. Review inline code comments
3. Check the logger output for detailed errors
4. Search the codebase for similar implementations

**File-specific errors** will always point to the exact file and line due to:
- TypeScript strict mode
- ESLint configuration
- Centralized error handling with stack traces
- Logger utility with detailed context

---

**Last Updated**: December 5, 2025
**Version**: 1.0.0
**Author**: RouteSync Development Team
