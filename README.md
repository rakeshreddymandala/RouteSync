# RouteSync - Carpooling Mobile App

<div align="center">
  <h3>🚗 Share Rides • Save Money • Save Planet 🌍</h3>
  <p>A modern, scalable carpooling application built with Expo & React Native</p>
</div>

---

## 🌟 Features

### Current Features (v1.0)
- ✅ **Phone OTP Authentication** - Secure login via phone number
- ✅ **Dual Mode** - Offer rides or find rides seamlessly
- ✅ **Real-time Tracking** - GPS-based live location tracking
- ✅ **Smart Search** - Find rides by origin, destination, date & time
- ✅ **In-app Chat** - Direct messaging between riders and drivers
- ✅ **Payment Integration** - Wallet, UPI, Cards, Net Banking
- ✅ **Ratings & Reviews** - Two-way rating system
- ✅ **Safety Features** - Emergency SOS, trip sharing, verified users
- ✅ **Subscription Plans** - Premium features with subscriptions
- ✅ **Push Notifications** - Real-time ride updates

### Coming Soon (v1.x)
- 🚧 **Event Carpooling** - Special rides for concerts, movies, festivals
- 🚧 **Recurring Rides** - Daily commute scheduling
- 🚧 **Advanced Matching** - AI-based preference matching
- 🚧 **Carbon Footprint Tracker** - Environmental impact tracking

### Future (v2.0+)
- 📦 **Package Delivery** - Send parcels with riders
- 🛡️ **Insurance Integration** - Ride insurance options
- 🚆 **Multi-modal Transport** - Integration with public transport

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────┐
│         React Native (Expo)                 │
│  ┌───────────┐  ┌───────────┐  ┌─────────┐ │
│  │Navigation │  │  Redux    │  │   UI    │ │
│  │  Layer    │  │  Store    │  │ Layer   │ │
│  └───────────┘  └───────────┘  └─────────┘ │
│  ┌───────────┐  ┌───────────┐  ┌─────────┐ │
│  │  API      │  │Socket.io  │  │ Utils   │ │
│  │ Services  │  │ Real-time │  │Helpers  │ │
│  └───────────┘  └───────────┘  └─────────┘ │
└─────────────────────────────────────────────┘
              ↓↑ HTTP/WebSocket
┌─────────────────────────────────────────────┐
│           Node.js Backend                   │
│  REST API • WebSocket • Push Notifications  │
└─────────────────────────────────────────────┘
```

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | Expo SDK 50, React Native 0.73 |
| **Language** | TypeScript |
| **State Management** | Redux Toolkit, Redux Persist |
| **Navigation** | React Navigation 6 |
| **API Client** | Axios with interceptors |
| **Real-time** | Socket.io Client |
| **Maps** | React Native Maps (Google Maps) |
| **Storage** | Expo Secure Store, AsyncStorage |
| **UI Components** | Custom design system |
| **Forms** | React Hook Form + Zod |
| **Notifications** | Expo Notifications |

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator
- Backend API running (see backend repo)

### Installation

```bash
# Clone repository
git clone <your-repo-url>
cd RouteSync

# Install dependencies
npm install

# Copy environment variables
copy .env.example .env

# Edit .env with your API keys
# Required: API_BASE_URL, GOOGLE_MAPS_API_KEY
```

### Running the App

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios

# Run on web
npm run web
```

---

## 📱 Environment Setup

### Required Environment Variables

Create a `.env` file with:

```env
# Backend
API_BASE_URL=http://your-backend-url.com/api
SOCKET_URL=http://your-backend-url.com

# Google Maps
GOOGLE_MAPS_API_KEY=your_google_maps_key

# Google Sign In
GOOGLE_WEB_CLIENT_ID=your_google_client_id

# Payment Gateway
RAZORPAY_KEY_ID=your_razorpay_key

# OneSignal (Push Notifications)
ONESIGNAL_APP_ID=your_onesignal_app_id

# Feature Flags
ENABLE_ADS=true
ENABLE_SUBSCRIPTION=true
ENABLE_EVENTS_FEATURE=false
```

---

## 📂 Project Structure

```
RouteSync/
├── App.tsx                 # Entry point
├── src/
│   ├── components/         # Reusable UI components
│   ├── config/            # App configuration
│   ├── hooks/             # Custom React hooks
│   ├── navigation/        # Navigation setup
│   ├── screens/           # Screen components
│   ├── services/          # API & external services
│   ├── state/             # Redux store & slices
│   ├── types/             # TypeScript definitions
│   └── utils/             # Utility functions
├── assets/                # Images, fonts, icons
└── docs/                  # Documentation
    ├── SYSTEM_DESIGN.md   # Complete system design
    └── features.md        # Feature specifications
```

---

## 🧭 Navigation Flow

```
Splash → Onboarding → Auth (Login → OTP → Register) → Main App
                                                          ↓
                                    ┌────────────────────┴────────────────────┐
                                    │                                         │
                              Bottom Tabs                                     │
                    ┌──────┬──────┬──────┬──────┬──────┐                    │
                    │ Home │ Rides│ Chat │Events│Profile│                    │
                    └──┬───┴──────┴──────┴──────┴───┬───┘                    │
                       │                             │                         │
            ┌──────────┴──────────┐         ┌───────┴────────┐               │
            │ Search • Create     │         │ Edit • Wallet  │               │
            │ Details • Booking   │         │ Settings • Help│               │
            │ Tracking • Rating   │         └────────────────┘               │
            └─────────────────────┘                                          │
                                                                              │
                                    ┌────────────────────────────────────────┘
                                    │
                              All features
```

---

## 🔥 Key Screens

### Authentication Flow
1. **Login** - Phone number entry
2. **OTP Verification** - 6-digit OTP input
3. **Registration** - New user profile creation

### Main App Flow
4. **Home** - Search/Offer rides with map
5. **Search Rides** - Filter and browse available rides
6. **Ride Details** - View ride information
7. **Create Ride** - Offer a new ride
8. **Booking** - Confirm and pay for ride
9. **Ride Tracking** - Live GPS tracking during trip
10. **Rating** - Rate rider/driver after completion
11. **My Rides** - View offered and booked rides
12. **Messages** - Chat with riders/drivers
13. **Profile** - User profile and settings
14. **Wallet** - Payment methods and balance
15. **Subscription** - Premium plans

---

## 🛠️ Development

### Code Style

```bash
# Run linter
npm run lint

# Type checking
npm run type-check

# Format code (if configured)
npm run format
```

### Adding New Features

1. **Create screen**: `src/screens/feature/MyScreen.tsx`
2. **Add route**: Update appropriate navigator
3. **Add types**: Update `src/types/index.ts`
4. **Add API service** (if needed): `src/services/api/myService.ts`
5. **Add Redux slice** (if needed): `src/state/slices/mySlice.ts`

### Debugging

```bash
# Clear cache
npm start -- --clear

# Enable remote debugging
# Shake device → Enable Remote JS Debugging

# View logs
# Use logger utility: logger.debug('message', data)
```

---

## 📚 Documentation

- **[System Design](./docs/SYSTEM_DESIGN.md)** - Complete architecture guide
- **[Features](./docs/features.md)** - Detailed feature specifications
- Inline code comments throughout the codebase

---

## 🔐 Security

- 🔒 **Token-based auth** with automatic refresh
- 🔑 **Secure storage** for sensitive data (tokens, keys)
- 🛡️ **API request signing** (if implemented on backend)
- 📱 **Certificate pinning** (production builds)
- 🚨 **Error logging** without exposing sensitive data

---

## 🧪 Testing

```bash
# Run unit tests
npm test

# Run with coverage
npm test -- --coverage

# Watch mode
npm test -- --watch
```

---

## 📦 Building for Production

### Android

```bash
# Build APK
eas build --platform android --profile production

# Build AAB (for Play Store)
eas build --platform android --profile production
```

### iOS

```bash
# Build IPA
eas build --platform ios --profile production
```

---

## 🐛 Known Issues & Limitations

1. **Maps performance** - May lag on older devices with many markers
2. **Background location** - Requires additional permissions on iOS
3. **Socket reconnection** - Max 5 attempts before manual reconnect needed

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is proprietary software. All rights reserved.

---

## 👥 Team

- **Development**: [Your Name]
- **Design**: [Designer Name]
- **Backend**: [Backend Dev Name]

---

## 📧 Support

For questions or support:
- 📧 Email: support@routesync.com
- 🐛 Issues: GitHub Issues
- 📖 Docs: [System Design Document](./docs/SYSTEM_DESIGN.md)

---

<div align="center">
  <p>Made with ❤️ for a sustainable future</p>
  <p>RouteSync © 2025</p>
</div>
