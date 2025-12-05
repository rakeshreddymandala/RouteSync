/**
 * Ride Slice
 * 
 * Manages ride search, creation, booking, and tracking state.
 */

import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { RideState, Ride, Booking, RideSearchForm } from '@/types';
import { rideService } from '@/services/api/rideService';
import { logger } from '@/utils/logger';

const initialState: RideState = {
  searchResults: [],
  myRides: [],
  myBookings: [],
  currentRide: null,
  isLoading: false,
  error: null,
};

// Async thunks
export const searchRides = createAsyncThunk(
  'ride/search',
  async (searchParams: RideSearchForm, { rejectWithValue }) => {
    try {
      const response = await rideService.searchRides(searchParams);
      return response.data;
    } catch (error: any) {
      logger.error('Search rides error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to search rides');
    }
  }
);

export const createRide = createAsyncThunk(
  'ride/create',
  async (rideData: any, { rejectWithValue }) => {
    try {
      const response = await rideService.createRide(rideData);
      return response.data;
    } catch (error: any) {
      logger.error('Create ride error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to create ride');
    }
  }
);

export const fetchMyRides = createAsyncThunk(
  'ride/fetchMyRides',
  async (_, { rejectWithValue }) => {
    try {
      const response = await rideService.getMyRides();
      return response.data;
    } catch (error: any) {
      logger.error('Fetch my rides error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch rides');
    }
  }
);

export const fetchMyBookings = createAsyncThunk(
  'ride/fetchMyBookings',
  async (_, { rejectWithValue }) => {
    try {
      const response = await rideService.getMyBookings();
      return response.data;
    } catch (error: any) {
      logger.error('Fetch bookings error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch bookings');
    }
  }
);

export const bookRide = createAsyncThunk(
  'ride/book',
  async ({ rideId, bookingData }: { rideId: string; bookingData: any }, { rejectWithValue }) => {
    try {
      const response = await rideService.bookRide(rideId, bookingData);
      return response.data;
    } catch (error: any) {
      logger.error('Book ride error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to book ride');
    }
  }
);

export const cancelRide = createAsyncThunk(
  'ride/cancel',
  async ({ rideId, reason }: { rideId: string; reason?: string }, { rejectWithValue }) => {
    try {
      const response = await rideService.cancelRide(rideId, reason);
      return response.data;
    } catch (error: any) {
      logger.error('Cancel ride error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to cancel ride');
    }
  }
);

export const startRide = createAsyncThunk(
  'ride/start',
  async (rideId: string, { rejectWithValue }) => {
    try {
      const response = await rideService.startRide(rideId);
      return response.data;
    } catch (error: any) {
      logger.error('Start ride error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to start ride');
    }
  }
);

export const completeRide = createAsyncThunk(
  'ride/complete',
  async (rideId: string, { rejectWithValue }) => {
    try {
      const response = await rideService.completeRide(rideId);
      return response.data;
    } catch (error: any) {
      logger.error('Complete ride error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to complete ride');
    }
  }
);

export const rateRide = createAsyncThunk(
  'ride/rate',
  async ({ rideId, rating, review }: { rideId: string; rating: number; review?: string }, { rejectWithValue }) => {
    try {
      const response = await rideService.rateRide(rideId, rating, review);
      return response.data;
    } catch (error: any) {
      logger.error('Rate ride error:', error);
      return rejectWithValue(error.response?.data?.message || 'Failed to rate ride');
    }
  }
);

// Ride slice
const rideSlice = createSlice({
  name: 'ride',
  initialState,
  reducers: {
    clearSearchResults: (state) => {
      state.searchResults = [];
    },
    setCurrentRide: (state, action: PayloadAction<Ride | null>) => {
      state.currentRide = action.payload;
    },
    updateRideLocation: (state, action: PayloadAction<{ rideId: string; location: any }>) => {
      if (state.currentRide?.id === action.payload.rideId) {
        state.currentRide.currentLocation = action.payload.location;
      }
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Search rides
    builder
      .addCase(searchRides.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchRides.fulfilled, (state, action) => {
        state.isLoading = false;
        state.searchResults = action.payload;
      })
      .addCase(searchRides.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Create ride
    builder
      .addCase(createRide.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(createRide.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myRides.unshift(action.payload);
      })
      .addCase(createRide.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch my rides
    builder
      .addCase(fetchMyRides.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMyRides.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myRides = action.payload;
      })
      .addCase(fetchMyRides.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Fetch my bookings
    builder
      .addCase(fetchMyBookings.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMyBookings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myBookings = action.payload;
      })
      .addCase(fetchMyBookings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });

    // Book ride
    builder
      .addCase(bookRide.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(bookRide.fulfilled, (state, action) => {
        state.isLoading = false;
        state.myBookings.unshift(action.payload);
      })
      .addCase(bookRide.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearSearchResults, setCurrentRide, updateRideLocation, clearError } = rideSlice.actions;
export default rideSlice.reducer;
