export const colors = {
  background: {
    primary: '#0A0A0A',
    secondary: '#141414',
    elevated: '#1E1E1E',
    overlay: 'rgba(0, 0, 0, 0.6)',
  },
  surface: {
    default: '#1E1E1E',
    raised: '#282828',
    overlay: '#323232',
  },
  text: {
    primary: '#FFFFFF',
    secondary: '#A0A0A0',
    tertiary: '#606060',
    inverse: '#0A0A0A',
    disabled: '#404040',
  },
  accent: {
    brand: '#FF5500',
    brandMuted: 'rgba(255, 85, 0, 0.15)',
    like: '#FF3B5C',
    likeMuted: 'rgba(255, 59, 92, 0.15)',
    verified: '#1D9BF0',
  },
  border: {
    default: 'rgba(255, 255, 255, 0.08)',
    subtle: 'rgba(255, 255, 255, 0.04)',
    strong: 'rgba(255, 255, 255, 0.16)',
  },
  skeleton: {
    base: '#1E1E1E',
    highlight: '#2A2A2A',
  },
  status: {
    error: '#FF453A',
    errorMuted: 'rgba(255, 69, 58, 0.12)',
    success: '#32D74B',
    warning: '#FFD60A',
  },
  paid: {
    badge: '#F5A623',
    badgeMuted: 'rgba(245, 166, 35, 0.12)',
    badgeBorder: 'rgba(245, 166, 35, 0.2)',
    lock: '#A0A0A0',
  },
} as const;

export type Colors = typeof colors;
