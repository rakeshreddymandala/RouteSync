/**
 * Root Navigator
 * 
 * Main navigation entry point that decides which navigator to show
 * based on authentication state.
 */

import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAppSelector, useAppDispatch } from '@/state/hooks';
import { loadStoredAuth } from '@/state/slices/authSlice';
import { RootStackParamList } from '@/types';

// Navigators
import AuthNavigator from './AuthNavigator';
import MainNavigator from './MainNavigator';

// Screens
import SplashScreen from '@/screens/SplashScreen';
import OnboardingScreen from '@/screens/OnboardingScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  const dispatch = useAppDispatch();
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const { isOnboarded } = useAppSelector((state) => state.app);
  const [isInitializing, setIsInitializing] = React.useState(true);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Load stored authentication
      await dispatch(loadStoredAuth());
      
      // Add any other initialization logic here
      // - Check app version
      // - Load cached data
      // - Initialize analytics
      
      await new Promise((resolve) => setTimeout(resolve, 2000)); // Minimum splash duration
    } catch (error) {
      console.error('App initialization error:', error);
    } finally {
      setIsInitializing(false);
    }
  };

  // Show splash screen during initialization
  if (isInitializing || isLoading) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          animation: 'fade',
        }}
      >
        {!isOnboarded ? (
          // Show onboarding for first-time users
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        ) : !isAuthenticated ? (
          // Show auth screens if not authenticated
          <Stack.Screen name="Auth" component={AuthNavigator} />
        ) : (
          // Show main app if authenticated
          <Stack.Screen name="Main" component={MainNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
