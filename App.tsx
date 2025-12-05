/**
 * App Entry Point
 * 
 * Main application component with providers and initialization.
 */

import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import Toast from 'react-native-toast-message';

// Redux store
import { store, persistor } from './src/state/store';

// Navigation
import RootNavigator from './src/navigation/RootNavigator';

// Error boundary
import ErrorBoundary from './src/components/ErrorBoundary';

// Loading component
import LoadingScreen from './src/screens/LoadingScreen';

export default function App() {
  useEffect(() => {
    // Initialize app-level services
    initializeServices();
  }, []);

  const initializeServices = async () => {
    try {
      // Load fonts
      // await Font.loadAsync({ ... });
      
      // Initialize analytics
      // await analyticsService.initialize();
      
      // Setup crash reporting
      // await sentryService.initialize();
      
    } catch (error) {
      console.error('Service initialization error:', error);
    }
  };

  return (
    <ErrorBoundary>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <Provider store={store}>
          <PersistGate loading={<LoadingScreen />} persistor={persistor}>
            <SafeAreaProvider>
              <StatusBar style="auto" />
              <RootNavigator />
              <Toast />
            </SafeAreaProvider>
          </PersistGate>
        </Provider>
      </GestureHandlerRootView>
    </ErrorBoundary>
  );
}
