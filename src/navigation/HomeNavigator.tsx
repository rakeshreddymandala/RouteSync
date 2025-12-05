/**
 * Home Navigator
 * 
 * Stack navigator for home and ride-related screens.
 */

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { HomeStackParamList } from '@/types';

// Screens
import HomeScreen from '@/screens/home/HomeScreen';
import SearchRidesScreen from '@/screens/home/SearchRidesScreen';
import RideDetailsScreen from '@/screens/rides/RideDetailsScreen';
import BookRideScreen from '@/screens/rides/BookRideScreen';
import CreateRideScreen from '@/screens/rides/CreateRideScreen';
import RideTrackingScreen from '@/screens/rides/RideTrackingScreen';
import RatingScreen from '@/screens/rides/RatingScreen';

const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeNavigator: React.FC = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="HomeScreen" component={HomeScreen} />
      <Stack.Screen name="SearchRides" component={SearchRidesScreen} />
      <Stack.Screen name="RideDetails" component={RideDetailsScreen} />
      <Stack.Screen name="BookRide" component={BookRideScreen} />
      <Stack.Screen name="CreateRide" component={CreateRideScreen} />
      <Stack.Screen 
        name="RideTracking" 
        component={RideTrackingScreen}
        options={{
          gestureEnabled: false, // Prevent swipe back during active ride
        }}
      />
      <Stack.Screen name="RatingScreen" component={RatingScreen} />
    </Stack.Navigator>
  );
};

export default HomeNavigator;
