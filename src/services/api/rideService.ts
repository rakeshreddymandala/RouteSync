/**
 * Ride Service
 * 
 * Handles all ride-related API calls.
 */

import { api } from './apiClient';
import { API_ENDPOINTS } from '@/config/app.config';
import { Ride, Booking, RideSearchForm, ApiResponse, PaginatedResponse } from '@/types';

export const rideService = {
  // Search for rides
  searchRides: (searchParams: RideSearchForm) => {
    return api.post<ApiResponse<Ride[]>>(API_ENDPOINTS.RIDES.SEARCH, searchParams);
  },

  // Create a new ride
  createRide: (rideData: any) => {
    return api.post<ApiResponse<Ride>>(API_ENDPOINTS.RIDES.CREATE, rideData);
  },

  // Get my offered rides
  getMyRides: () => {
    return api.get<ApiResponse<Ride[]>>(API_ENDPOINTS.RIDES.MY_RIDES);
  },

  // Get my bookings
  getMyBookings: () => {
    return api.get<ApiResponse<Booking[]>>(API_ENDPOINTS.BOOKING.MY_BOOKINGS);
  },

  // Get ride details
  getRideDetails: (rideId: string) => {
    return api.get<ApiResponse<Ride>>(
      API_ENDPOINTS.RIDES.RIDE_DETAILS.replace(':id', rideId)
    );
  },

  // Book a ride
  bookRide: (rideId: string, bookingData: any) => {
    return api.post<ApiResponse<Booking>>(
      API_ENDPOINTS.RIDES.BOOK.replace(':id', rideId),
      bookingData
    );
  },

  // Cancel a ride (driver)
  cancelRide: (rideId: string, reason?: string) => {
    return api.post<ApiResponse>(
      API_ENDPOINTS.RIDES.CANCEL.replace(':id', rideId),
      { reason }
    );
  },

  // Cancel a booking (passenger)
  cancelBooking: (bookingId: string, reason?: string) => {
    return api.post<ApiResponse>(
      API_ENDPOINTS.BOOKING.CANCEL.replace(':id', bookingId),
      { reason }
    );
  },

  // Start a ride
  startRide: (rideId: string) => {
    return api.post<ApiResponse<Ride>>(
      API_ENDPOINTS.RIDES.START.replace(':id', rideId)
    );
  },

  // Complete a ride
  completeRide: (rideId: string) => {
    return api.post<ApiResponse<Ride>>(
      API_ENDPOINTS.RIDES.COMPLETE.replace(':id', rideId)
    );
  },

  // Rate a ride
  rateRide: (rideId: string, rating: number, review?: string, tags?: string[]) => {
    return api.post<ApiResponse>(
      API_ENDPOINTS.RIDES.RATE.replace(':id', rideId),
      { rating, review, tags }
    );
  },

  // Update ride location (during active ride)
  updateLocation: (rideId: string, location: { latitude: number; longitude: number }) => {
    return api.patch<ApiResponse>(
      `${API_ENDPOINTS.RIDES.RIDE_DETAILS.replace(':id', rideId)}/location`,
      { location }
    );
  },
};
