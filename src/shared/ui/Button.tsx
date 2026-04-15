import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  type ViewStyle,
  type TextStyle,
  type TouchableOpacityProps,
} from 'react-native';
import { colors, spacing, typography, radii, borders, opacity } from '@/theme';
import { LAYOUT } from '@/constants';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps extends TouchableOpacityProps {
  label: string;
  variant?: ButtonVariant;
  isLoading?: boolean;
}

interface VariantTokens {
  container: ViewStyle;
  label: TextStyle;
}

const variantTokens: Record<ButtonVariant, VariantTokens> = {
  primary: {
    container: {
      backgroundColor: colors.accent.brand,
    },
    label: {
      color: colors.text.inverse,
    },
  },
  secondary: {
    container: {
      backgroundColor: colors.surface.raised,
      borderWidth: borders.thin,
      borderColor: colors.border.strong,
    },
    label: {
      color: colors.text.primary,
    },
  },
  ghost: {
    container: {
      backgroundColor: 'transparent',
    },
    label: {
      color: colors.accent.brand,
    },
  },
};

export function Button({
  label,
  variant = 'primary',
  isLoading = false,
  disabled,
  style,
  ...touchableProps
}: ButtonProps) {
  const isDisabled = disabled ?? isLoading;
  const { container, label: labelStyle } = variantTokens[variant];
  const indicatorColor =
    variant === 'primary' ? colors.text.inverse : colors.accent.brand;

  return (
    <TouchableOpacity
      {...touchableProps}
      disabled={isDisabled}
      style={[styles.base, container, isDisabled && styles.disabled, style]}
      activeOpacity={opacity.activePress}
    >
      {isLoading ? (
        <ActivityIndicator color={indicatorColor} size="small" />
      ) : (
        <Text style={[styles.label, labelStyle]}>{label}</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    paddingVertical: spacing.sm + spacing.xxs,
    paddingHorizontal: spacing.lg,
    borderRadius: radii.md,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: LAYOUT.minTouchTargetSize,
  },
  label: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.semiBold,
  },
  disabled: {
    opacity: opacity.disabled,
  },
});
