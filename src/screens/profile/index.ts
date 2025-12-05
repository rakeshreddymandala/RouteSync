// Edit Profile, Ride History, Wallet, Subscription, Settings, Emergency Contacts, Help & Support Screens
// TODO: Implement each screen individually

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, SPACING, TYPOGRAPHY } from '@/config/app.config';

const createPlaceholderScreen = (title: string) => () => (
  <SafeAreaView style={styles.container}>
    <Text style={styles.title}>{title}</Text>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: SPACING.lg },
  title: { fontSize: TYPOGRAPHY.fontSize['2xl'], fontWeight: 'bold', color: COLORS.text },
});

export const EditProfileScreen = createPlaceholderScreen('Edit Profile');
export const RideHistoryScreen = createPlaceholderScreen('Ride History');
export const WalletScreen = createPlaceholderScreen('Wallet');
export const SubscriptionScreen = createPlaceholderScreen('Subscription');
export const SettingsScreen = createPlaceholderScreen('Settings');
export const EmergencyContactsScreen = createPlaceholderScreen('Emergency Contacts');
export const HelpSupportScreen = createPlaceholderScreen('Help & Support');
