# RouteSync - Getting Started Guide

## ⚡ Quick Setup (5 minutes)

### Step 1: Install Dependencies

```bash
cd RouteSync
npm install
```

### Step 2: Configure Environment

```bash
# Copy environment template
copy .env.example .env
```

Edit `.env` and add:
```env
API_BASE_URL=http://localhost:3000/api
SOCKET_URL=http://localhost:3000
GOOGLE_MAPS_API_KEY=your_key_here
```

### Step 3: Start Development

```bash
npm start
```

Then press:
- `a` for Android
- `i` for iOS
- `w` for web

---

## 📱 First-Time App Flow

1. **Launch App** → Splash Screen
2. **Onboarding** (first time only) → 3 slides
3. **Login** → Enter phone number
4. **OTP** → Verify 6-digit code
5. **Registration** (new users) → Enter name & email
6. **Home Screen** → Start using the app!

---

## 🏠 Main Features

### As a Passenger (Finding Rides)
1. Tap "Find a Ride" on home screen
2. Enter origin & destination
3. Select date and number of seats
4. Browse available rides
5. View ride details
6. Book and pay
7. Track ride in real-time
8. Rate driver after completion

### As a Driver (Offering Rides)
1. Tap "Offer a Ride" on home screen
2. Enter route details
3. Set departure time
4. Add vehicle details
5. Set price per seat
6. Publish ride
7. Accept booking requests
8. Start navigation
9. Complete ride

---

## 🗂️ Where to Find Things

| Need | Location |
|------|----------|
| **Screen files** | `src/screens/` |
| **API calls** | `src/services/api/` |
| **State management** | `src/state/slices/` |
| **Navigation** | `src/navigation/` |
| **Utilities** | `src/utils/` |
| **Type definitions** | `src/types/index.ts` |
| **Configuration** | `src/config/app.config.ts` |

---

## 🔧 Common Tasks

### Adding a New Screen

```typescript
// 1. Create screen file
// src/screens/myFeature/MyScreen.tsx
import React from 'react';
import { View, Text } from 'react-native';

const MyScreen = () => {
  return (
    <View>
      <Text>My New Screen</Text>
    </View>
  );
};

export default MyScreen;

// 2. Add to navigator
// src/navigation/HomeNavigator.tsx
import MyScreen from '@/screens/myFeature/MyScreen';

<Stack.Screen name="MyScreen" component={MyScreen} />

// 3. Navigate to it
navigation.navigate('MyScreen');
```

### Making an API Call

```typescript
// 1. Define service method (if not exists)
// src/services/api/myService.ts
export const myService = {
  getData: () => api.get('/my-endpoint'),
};

// 2. Create Redux action (optional)
// src/state/slices/mySlice.ts
export const fetchData = createAsyncThunk(
  'my/fetch',
  async () => {
    const response = await myService.getData();
    return response.data;
  }
);

// 3. Use in component
const MyComponent = () => {
  const dispatch = useAppDispatch();
  
  useEffect(() => {
    dispatch(fetchData());
  }, []);
};
```

### Accessing User Data

```typescript
import { useAppSelector } from '@/state/hooks';

const MyComponent = () => {
  const user = useAppSelector((state) => state.auth.user);
  
  return <Text>Hello, {user?.name}!</Text>;
};
```

---

## 🎨 Styling Guide

Use the design system from `app.config.ts`:

```typescript
import { COLORS, SPACING, TYPOGRAPHY } from '@/config/app.config';

const styles = StyleSheet.create({
  container: {
    padding: SPACING.lg,
    backgroundColor: COLORS.background,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize['2xl'],
    color: COLORS.text,
    fontWeight: 'bold',
  },
});
```

---

## 🐛 Troubleshooting

### App won't start
```bash
npm start -- --clear
```

### Build errors
```bash
rm -rf node_modules
npm install
```

### Type errors
```bash
npm run type-check
```

### Can't connect to backend
1. Check `.env` has correct `API_BASE_URL`
2. Ensure backend is running
3. Check network connectivity

---

## 📞 Getting Help

1. Check [System Design Doc](./SYSTEM_DESIGN.md)
2. Search codebase for similar examples
3. Check error logs: `logger.getLogs()`
4. Contact team lead

---

## ✅ Ready to Code!

You're all set! Start by exploring:
1. `src/screens/home/HomeScreen.tsx` - See a complete screen example
2. `src/services/api/authService.ts` - See API integration
3. `src/state/slices/authSlice.ts` - See Redux patterns

**Happy coding! 🚀**
