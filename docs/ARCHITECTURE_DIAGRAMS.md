# RouteSync - Architecture & Flow Diagrams

## System Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              MOBILE APP (React Native)                       │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                           PRESENTATION LAYER                            │ │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────┐ │ │
│  │  │Onboarding│  │   Auth   │  │   Home   │  │  Rides   │  │ Profile │ │ │
│  │  │ Screens  │  │ Screens  │  │ Screens  │  │ Screens  │  │ Screens │ │ │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘  └─────────┘ │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                        │                                     │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                          NAVIGATION LAYER                               │ │
│  │  ┌──────────────────────────────────────────────────────────────────┐  │ │
│  │  │  React Navigation (Native Stack + Bottom Tabs + Drawer)          │  │ │
│  │  │  • RootNavigator → AuthNavigator / MainNavigator                 │  │ │
│  │  │  • HomeNavigator, ProfileNavigator (Nested Stacks)               │  │ │
│  │  └──────────────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                        │                                     │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                      STATE MANAGEMENT LAYER                             │ │
│  │  ┌──────────────────────────────────────────────────────────────────┐  │ │
│  │  │                      Redux Toolkit Store                          │  │ │
│  │  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │  │ │
│  │  │  │   Auth   │  │   Ride   │  │   Chat   │  │   App    │        │  │ │
│  │  │  │  Slice   │  │  Slice   │  │  Slice   │  │  Slice   │        │  │ │
│  │  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │  │ │
│  │  │                                                                   │  │ │
│  │  │  Redux Persist (AsyncStorage) for offline support                │  │ │
│  │  └──────────────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                        │                                     │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                       BUSINESS LOGIC LAYER                              │ │
│  │  ┌──────────────────────────────────────────────────────────────────┐  │ │
│  │  │                      Services & Utilities                         │  │ │
│  │  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐        │  │ │
│  │  │  │   API    │  │  Socket  │  │ Location │  │  Logger  │        │  │ │
│  │  │  │ Services │  │ Service  │  │ Service  │  │ /Errors  │        │  │ │
│  │  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘        │  │ │
│  │  └──────────────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                        │                                     │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                     DATA ACCESS LAYER                                   │ │
│  │  ┌──────────────────────────────────────────────────────────────────┐  │ │
│  │  │  Axios HTTP Client (with interceptors for auth & error handling) │  │ │
│  │  │  Socket.io Client (WebSocket for real-time communication)        │  │ │
│  │  │  Secure Storage (Expo SecureStore for tokens)                    │  │ │
│  │  └──────────────────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
                                        │
                           HTTP/WebSocket Connection
                                        ↓↑
┌─────────────────────────────────────────────────────────────────────────────┐
│                              BACKEND SERVICES                                │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                           REST API (Node.js)                            │ │
│  │  • Authentication • Rides • Bookings • Payments • Notifications        │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                      WebSocket Server (Socket.io)                       │ │
│  │  • Live Location • Chat • Real-time Updates                            │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────────┐ │
│  │                     External Services Integration                       │ │
│  │  • Google Maps API • Payment Gateway • Push Notifications • SMS        │ │
│  └────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## User Journey Flow

### Passenger Journey (Booking a Ride)

```
START
  │
  ├─→ [Open App] → [Check Auth] 
  │                     │
  │                     ├─→ [Not Authenticated] → [Login] → [OTP] → [Register]
  │                     │
  │                     └─→ [Authenticated] → [Home Screen]
  │
  ├─→ [Tap "Find a Ride"]
  │
  ├─→ [Enter Search Details]
  │     • Origin (with GPS/manual)
  │     • Destination
  │     • Date & Time
  │     • Number of Seats
  │
  ├─→ [View Search Results]
  │     • List of available rides
  │     • Filter by: Price, Time, Vehicle Type, Ratings
  │
  ├─→ [Select Ride] → [View Ride Details]
  │     • Driver info & rating
  │     • Route on map
  │     • Price breakdown
  │     • Vehicle details
  │     • Preferences (music, smoking, etc.)
  │
  ├─→ [Book Ride]
  │
  ├─→ [Select Payment Method]
  │     • Wallet
  │     • Card
  │     • UPI
  │     • Net Banking
  │
  ├─→ [Confirm Booking] → [Payment]
  │
  ├─→ [Booking Confirmed]
  │     • Receive confirmation notification
  │     • Can chat with driver
  │
  ├─→ [Ride Day]
  │
  ├─→ [Track Ride in Real-time]
  │     • See driver approaching on map
  │     • Get notification when driver arrives
  │     • Live route tracking during trip
  │
  ├─→ [Ride Complete]
  │
  ├─→ [Rate Driver]
  │     • 1-5 stars
  │     • Optional review
  │     • Tags (punctual, friendly, etc.)
  │
END
```

---

### Driver Journey (Offering a Ride)

```
START
  │
  ├─→ [Open App] → [Authenticated] → [Home Screen]
  │
  ├─→ [Tap "Offer a Ride"]
  │
  ├─→ [Create Ride Form]
  │     • Origin (current location or manual)
  │     • Destination
  │     • Departure date & time
  │     • Vehicle type (Car/Bike)
  │     • Vehicle details (model, color, number)
  │     • Available seats
  │     • Price per seat
  │     • Preferences (music, smoking, pets, etc.)
  │     • Is recurring ride? (daily commute)
  │
  ├─→ [Review Route on Map]
  │     • Confirm route
  │     • Add intermediate stops (optional)
  │
  ├─→ [Publish Ride]
  │
  ├─→ [Receive Booking Requests]
  │     • Real-time notifications
  │     • View passenger profile
  │     • Accept or decline
  │
  ├─→ [Accept Booking]
  │     • Passenger confirmed
  │     • Can chat with passenger
  │
  ├─→ [Ride Day]
  │
  ├─→ [Start Ride]
  │     • Tap "Start Navigation"
  │     • Enable location sharing
  │     • Passengers can track live
  │
  ├─→ [Pick up Passengers]
  │     • Navigate to pickup points
  │     • Mark "Passenger Picked Up"
  │
  ├─→ [Drive to Destination]
  │     • Follow navigation
  │     • Location updates every 5 seconds
  │
  ├─→ [Drop Passengers]
  │     • Mark "Passenger Dropped"
  │
  ├─→ [Complete Ride]
  │     • Automatic payment settlement
  │     • Amount added to wallet
  │
  ├─→ [Rate Passengers]
  │     • Individual ratings
  │
END
```

---

## State Management Flow

### Redux Data Flow

```
┌────────────────────────────────────────────────────────────────┐
│                        USER ACTION                             │
│  (Button Click, Form Submit, Screen Mount)                     │
└────────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌────────────────────────────────────────────────────────────────┐
│                   DISPATCH ACTION                              │
│  dispatch(searchRides(params))                                 │
└────────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌────────────────────────────────────────────────────────────────┐
│                    ASYNC THUNK                                 │
│  • createAsyncThunk executes                                   │
│  • Calls API service                                           │
│  • Handles loading, success, error states                      │
└────────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌────────────────────────────────────────────────────────────────┐
│                   API CALL                                     │
│  • Axios sends HTTP request                                    │
│  • Request interceptor adds auth token                         │
│  • Response interceptor handles errors                         │
└────────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌────────────────────────────────────────────────────────────────┐
│                   BACKEND RESPONSE                             │
│  • Success: Data returned                                      │
│  • Error: Error object returned                                │
└────────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌────────────────────────────────────────────────────────────────┐
│              REDUX REDUCER UPDATE STATE                        │
│  • fulfilled: Update state with data, isLoading = false        │
│  • rejected: Set error, isLoading = false                      │
│  • pending: Set isLoading = true                               │
└────────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌────────────────────────────────────────────────────────────────┐
│                COMPONENT RE-RENDERS                            │
│  • useAppSelector reads new state                              │
│  • Component updates UI based on new data                      │
└────────────────────────────────────────────────────────────────┘
```

---

## Real-time Communication Flow

### Socket.io Connection & Events

```
┌─────────────────────────────────────────────────────────────────┐
│                          APP LAUNCH                             │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│                   USER LOGS IN                                  │
│  • Auth token received                                          │
└─────────────────────────────────────────────────────────────────┘
                            │
                            ↓
┌─────────────────────────────────────────────────────────────────┐
│              SOCKET CONNECTION ESTABLISHED                      │
│  socketService.connect(token)                                   │
│  • WebSocket handshake with auth token                          │
│  • Connection confirmed                                         │
└─────────────────────────────────────────────────────────────────┘
                            │
                   ┌────────┴────────┐
                   │                 │
                   ↓                 ↓
┌──────────────────────────┐  ┌──────────────────────────┐
│    EMIT EVENTS (Send)    │  │  LISTEN EVENTS (Receive) │
│                          │  │                          │
│ • ride:location:update   │  │ • ride:location:update   │
│ • ride:status:change     │  │ • ride:status:change     │
│ • chat:message:send      │  │ • chat:message:new       │
│ • join:ride              │  │ • booking:received       │
│ • join:chat              │  │ • booking:cancelled      │
│                          │  │ • driver:arrived         │
└──────────────────────────┘  └──────────────────────────┘
                   │                 │
                   │                 ↓
                   │    ┌────────────────────────┐
                   │    │   EVENT HANDLER        │
                   │    │ • Update Redux state   │
                   │    │ • Show notification    │
                   │    │ • Update UI            │
                   │    └────────────────────────┘
                   │
                   ↓
┌─────────────────────────────────────────────────────────────────┐
│                     REAL-TIME UPDATES                           │
│  • Map updates with new driver location every 5 seconds         │
│  • Chat messages appear instantly                               │
│  • Booking notifications in real-time                           │
│  • Ride status changes reflected immediately                    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Payment Flow

```
┌──────────────────────┐
│  User Confirms Booking│
└──────────────────────┘
           │
           ↓
┌──────────────────────┐
│  Select Payment Method│
│  • Wallet            │
│  • Card              │
│  • UPI               │
│  • Net Banking       │
└──────────────────────┘
           │
           ↓
┌──────────────────────┐
│  Create Payment Order │
│  POST /payments/create│
│  • Get order ID      │
│  • Get amount        │
└──────────────────────┘
           │
           ↓
┌──────────────────────┐
│  Payment Gateway     │
│  (Razorpay/Stripe)   │
│  • User enters details│
│  • Gateway processes │
└──────────────────────┘
           │
           ├─→ [Success]
           │      │
           │      ↓
           │  ┌──────────────────────┐
           │  │  Verify Payment      │
           │  │  POST /payments/verify│
           │  │  • Signature check   │
           │  └──────────────────────┘
           │      │
           │      ↓
           │  ┌──────────────────────┐
           │  │  Booking Confirmed   │
           │  │  • Update booking    │
           │  │  • Send notification │
           │  └──────────────────────┘
           │
           └─→ [Failure]
                  │
                  ↓
              ┌──────────────────────┐
              │  Show Error Message  │
              │  • Retry option      │
              └──────────────────────┘
```

---

## Error Handling Flow

```
┌──────────────────────────────────────────────────────────────────┐
│                       ERROR OCCURS                               │
│  • API error                                                     │
│  • Network error                                                 │
│  • Validation error                                              │
│  • Component error                                               │
└──────────────────────────────────────────────────────────────────┘
                            │
                   ┌────────┴────────┐
                   │                 │
                   ↓                 ↓
    ┌─────────────────────┐   ┌─────────────────────┐
    │  React Error        │   │   JS Error          │
    │  Boundary           │   │   (API, Logic, etc.)│
    └─────────────────────┘   └─────────────────────┘
            │                           │
            ↓                           ↓
    ┌─────────────────────┐   ┌─────────────────────┐
    │  Render Fallback    │   │  errorHandler.handle│
    │  UI                 │   │  • Parse error      │
    │  • Error message    │   │  • Log to console   │
    │  • Retry button     │   │  • Show toast       │
    └─────────────────────┘   │  • Send to Sentry   │
                              └─────────────────────┘
                                        │
                                        ↓
                              ┌─────────────────────┐
                              │  User Sees Error    │
                              │  • Friendly message │
                              │  • Action to take   │
                              └─────────────────────┘
```

---

## Offline Handling Strategy

```
┌──────────────────────────────────────────────────────────────────┐
│                    APP STATE                                     │
│                                                                  │
│  ┌──────────────┐                ┌──────────────┐              │
│  │   ONLINE     │                │   OFFLINE    │              │
│  │              │◄──────────────►│              │              │
│  │ • API calls  │  Network lost  │ • Show cache │              │
│  │ • Real-time  │                │ • Queue ops  │              │
│  │ • Full access│  Network back  │ • Sync later │              │
│  └──────────────┘                └──────────────┘              │
│                                                                  │
│  Persistent Data (Redux Persist):                               │
│  • User profile                                                 │
│  • Auth tokens                                                  │
│  • App preferences                                              │
│  • Last known location                                          │
│                                                                  │
│  Cached Data (AsyncStorage):                                    │
│  • Recent searches                                              │
│  • Ride history                                                 │
│  • Saved places                                                 │
│                                                                  │
│  NOT Available Offline:                                         │
│  • Live ride search                                             │
│  • Real-time tracking                                           │
│  • New bookings                                                 │
│  • Chat (requires connection)                                   │
└──────────────────────────────────────────────────────────────────┘
```

---

**Documentation Version**: 1.0  
**Last Updated**: December 5, 2025  
**For**: RouteSync Mobile App (Expo/React Native)
