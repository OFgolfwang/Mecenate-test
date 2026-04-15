export const borders = {
  thin: 1,
} as const;

export const opacity = {
  disabled: 0.5,
  activePress: 0.75,
  statPress: 0.7,
} as const;

export const animation = {
  skeletonPulseDurationMs: 800,
} as const;

export type Borders = typeof borders;
export type Opacity = typeof opacity;
export type Animation = typeof animation;
