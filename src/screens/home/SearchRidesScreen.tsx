/**
 * Search Rides Screen
 * 
 * Search for available rides based on origin, destination, date.
 * TODO: Implement search form and results list.
 */

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeStackParamList } from '@/types';
import { COLORS, SPACING, TYPOGRAPHY } from '@/config/app.config';

type Props = NativeStackScreenProps<HomeStackParamList, 'SearchRides'>;

const SearchRidesScreen: React.FC<Props> = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Search Rides</Text>
      <Text style={styles.subtitle}>TODO: Implement search functionality</Text>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: SPACING.lg,
  },
  title: {
    fontSize: TYPOGRAPHY.fontSize['2xl'],
    fontWeight: 'bold',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: TYPOGRAPHY.fontSize.base,
    color: COLORS.textLight,
    marginTop: SPACING.sm,
  },
});

export default SearchRidesScreen;
