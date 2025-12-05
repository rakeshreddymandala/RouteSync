// Ride Tracking Screen - TODO: Implement live map tracking
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, TYPOGRAPHY } from '@/config/app.config';

const RideTrackingScreen = () => (
  <SafeAreaView style={styles.container}>
    <Text style={styles.title}>Ride Tracking</Text>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SPACING.lg },
  title: { fontSize: TYPOGRAPHY.fontSize['2xl'], fontWeight: 'bold', color: COLORS.text },
});

export default RideTrackingScreen;
