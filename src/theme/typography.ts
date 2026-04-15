import { Platform } from 'react-native';

const fontFamily = Platform.select({
  ios: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },
  android: {
    regular: 'Roboto',
    medium: 'Roboto-Medium',
    semiBold: 'Roboto-Bold',
    bold: 'Roboto-Bold',
  },
  default: {
    regular: 'System',
    medium: 'System',
    semiBold: 'System',
    bold: 'System',
  },
}) as { regular: string; medium: string; semiBold: string; bold: string };

export const typography = {
  fontFamily,
  fontSize: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 30,
  },
  fontWeight: {
    regular: '400' as const,
    medium: '500' as const,
    semiBold: '600' as const,
    bold: '700' as const,
  },
  lineHeight: {
    tight: 1.2,
    normal: 1.4,
    relaxed: 1.6,
  },
  preset: {
    title: {
      fontSize: 20,
      fontWeight: '700' as const,
      lineHeight: 24,
    },
    heading: {
      fontSize: 17,
      fontWeight: '600' as const,
      lineHeight: 22,
    },
    body: {
      fontSize: 15,
      fontWeight: '400' as const,
      lineHeight: 22,
    },
    caption: {
      fontSize: 13,
      fontWeight: '400' as const,
      lineHeight: 18,
    },
    micro: {
      fontSize: 11,
      fontWeight: '500' as const,
      lineHeight: 14,
    },
    username: {
      fontSize: 14,
      fontWeight: '600' as const,
      lineHeight: 18,
    },
    stat: {
      fontSize: 13,
      fontWeight: '500' as const,
      lineHeight: 16,
    },
  },
} as const;

export type Typography = typeof typography;
