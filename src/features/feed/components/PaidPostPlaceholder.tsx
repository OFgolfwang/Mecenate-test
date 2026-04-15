import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radii, typography, borders } from '@/theme';

export function PaidPostPlaceholder() {
  return (
    <View style={styles.container}>
      <Text style={styles.lockIcon}>🔒</Text>
      <View style={styles.textBlock}>
        <Text style={styles.heading}>Платный контент</Text>
        <Text style={styles.description}>
          Оформите подписку, чтобы читать этот пост
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    backgroundColor: colors.paid.badgeMuted,
    borderRadius: radii.md,
    borderWidth: borders.thin,
    borderColor: colors.paid.badgeBorder,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.md,
  },
  lockIcon: {
    fontSize: typography.fontSize.xl,
  },
  textBlock: {
    flex: 1,
    gap: spacing.xxs,
  },
  heading: {
    ...typography.preset.caption,
    fontWeight: typography.fontWeight.semiBold,
    color: colors.paid.badge,
  },
  description: {
    ...typography.preset.caption,
    color: colors.text.secondary,
  },
});
