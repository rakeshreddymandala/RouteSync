// Events Screen - Future Feature
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, TYPOGRAPHY } from '@/config/app.config';

const EventsScreen = () => (
  <SafeAreaView style={styles.container}>
    <Text style={styles.title}>Events</Text>
    <Text style={styles.subtitle}>Coming Soon!</Text>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SPACING.lg },
  title: { fontSize: TYPOGRAPHY.fontSize['2xl'], fontWeight: 'bold', color: COLORS.text },
  subtitle: { fontSize: TYPOGRAPHY.fontSize.base, color: COLORS.textLight, marginTop: SPACING.sm },
});

export default EventsScreen;
