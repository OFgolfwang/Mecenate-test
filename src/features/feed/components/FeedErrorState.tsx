import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '@/shared/ui';
import { colors, spacing, typography } from '@/theme';
import { LAYOUT } from '@/constants';
import { isNetworkError } from '@/api';

interface FeedErrorStateProps {
  error: unknown;
  onRetry: () => void;
}

function resolveErrorMessage(error: unknown): string {
  if (isNetworkError(error)) {
    return 'Нет соединения с интернетом.\nПроверьте сеть и попробуйте снова.';
  }
  return 'Не удалось загрузить публикации.\nЧто-то пошло не так на сервере.';
}

export function FeedErrorState({ error, onRetry }: FeedErrorStateProps) {
  const errorMessage = resolveErrorMessage(error);

  return (
    <View style={styles.container}>
      <Text style={styles.errorIcon}>⚠️</Text>
      <Text style={styles.errorMessage}>{errorMessage}</Text>
      <Button label="Повторить" onPress={onRetry} variant="secondary" style={styles.retryButton} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.md,
  },
  errorIcon: {
    fontSize: LAYOUT.errorIconFontSize,
  },
  errorMessage: {
    ...typography.preset.body,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  retryButton: {
    marginTop: spacing.sm,
    minWidth: LAYOUT.retryButtonMinWidth,
  },
});
