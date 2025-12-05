/**
 * Location Utility
 * 
 * Handles location permissions, fetching, and calculations.
 */

import * as Location from 'expo-location';
import { MAP_CONFIG } from '@/config/app.config';
import { Coordinates } from '@/types';
import { logger } from './logger';

export const locationService = {
  // Request location permission
  async requestPermission(): Promise<boolean> {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      logger.error('Request location permission error:', error);
      return false;
    }
  },

  // Request background location permission
  async requestBackgroundPermission(): Promise<boolean> {
    try {
      const { status } = await Location.requestBackgroundPermissionsAsync();
      return status === 'granted';
    } catch (error) {
      logger.error('Request background location permission error:', error);
      return false;
    }
  },

  // Get current location
  async getCurrentLocation(): Promise<Coordinates | null> {
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        logger.warn('Location permission not granted');
        return null;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: MAP_CONFIG.LOCATION_ACCURACY,
      });

      return {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };
    } catch (error) {
      logger.error('Get current location error:', error);
      return null;
    }
  },

  // Watch location (for live tracking)
  async watchLocation(
    callback: (location: Coordinates) => void
  ): Promise<Location.LocationSubscription | null> {
    try {
      const { status } = await Location.getForegroundPermissionsAsync();
      
      if (status !== 'granted') {
        logger.warn('Location permission not granted');
        return null;
      }

      return await Location.watchPositionAsync(
        {
          accuracy: MAP_CONFIG.LOCATION_ACCURACY,
          timeInterval: MAP_CONFIG.LOCATION_UPDATE_INTERVAL,
          distanceInterval: MAP_CONFIG.LOCATION_UPDATE_DISTANCE,
        },
        (location) => {
          callback({
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
          });
        }
      );
    } catch (error) {
      logger.error('Watch location error:', error);
      return null;
    }
  },

  // Calculate distance between two points (Haversine formula)
  calculateDistance(coord1: Coordinates, coord2: Coordinates): number {
    const R = 6371; // Radius of Earth in km
    const dLat = this.toRad(coord2.latitude - coord1.latitude);
    const dLon = this.toRad(coord2.longitude - coord1.longitude);
    
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(coord1.latitude)) *
        Math.cos(this.toRad(coord2.latitude)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distance = R * c;
    
    return Math.round(distance * 10) / 10; // Round to 1 decimal
  },

  // Convert degrees to radians
  toRad(degrees: number): number {
    return degrees * (Math.PI / 180);
  },

  // Reverse geocode (get address from coordinates)
  async reverseGeocode(coordinates: Coordinates): Promise<string> {
    try {
      const results = await Location.reverseGeocodeAsync(coordinates);
      
      if (results.length > 0) {
        const result = results[0];
        return `${result.name || ''}, ${result.street || ''}, ${result.city || ''}, ${result.region || ''}`.trim();
      }
      
      return 'Unknown location';
    } catch (error) {
      logger.error('Reverse geocode error:', error);
      return 'Unknown location';
    }
  },

  // Format distance for display
  formatDistance(distance: number): string {
    if (distance < 1) {
      return `${Math.round(distance * 1000)} m`;
    }
    return `${distance.toFixed(1)} km`;
  },
};
