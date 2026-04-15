import React from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { colors, spacing } from '@/theme';

interface FeedFooterLoaderProps {
  isVisible: boolean;
}

export function FeedFooterLoader({ isVisible }: FeedFooterLoaderProps) {
  if (!isVisible) return null;

  return (
    <View style={styles.container}>
      <ActivityIndicator color={colors.accent.brand} size="small" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
