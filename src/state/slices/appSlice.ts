/**
 * App Slice
 * 
 * Manages general app state like onboarding, location, permissions, theme.
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppState, Coordinates } from '@/types';

const initialState: AppState = {
  isOnboarded: false,
  currentLocation: null,
  locationPermission: 'undetermined',
  notificationPermission: 'undetermined',
  isConnected: true,
  theme: 'light',
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setOnboarded: (state, action: PayloadAction<boolean>) => {
      state.isOnboarded = action.payload;
    },
    setCurrentLocation: (state, action: PayloadAction<Coordinates | null>) => {
      state.currentLocation = action.payload;
    },
    setLocationPermission: (state, action: PayloadAction<'granted' | 'denied' | 'undetermined'>) => {
      state.locationPermission = action.payload;
    },
    setNotificationPermission: (state, action: PayloadAction<'granted' | 'denied' | 'undetermined'>) => {
      state.notificationPermission = action.payload;
    },
    setConnected: (state, action: PayloadAction<boolean>) => {
      state.isConnected = action.payload;
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.theme = action.payload;
    },
  },
});

export const {
  setOnboarded,
  setCurrentLocation,
  setLocationPermission,
  setNotificationPermission,
  setConnected,
  setTheme,
} = appSlice.actions;

export default appSlice.reducer;
