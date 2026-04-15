import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SkeletonBox } from '@/shared/ui';
import { colors, spacing, radii, borders } from '@/theme';
import { FEED_CONFIG } from '@/constants';

const { skeleton, authorAvatarSize } = FEED_CONFIG;

function PostCardSkeleton() {
  return (
    <View style={styles.card}>
      <View style={styles.authorRow}>
        <SkeletonBox
          width={authorAvatarSize}
          height={authorAvatarSize}
          borderRadius={authorAvatarSize / 2}
        />
        <View style={styles.authorTextBlock}>
          <SkeletonBox width={skeleton.authorNameWidthPercent} height={skeleton.textLineHeight} />
          <SkeletonBox width={skeleton.authorMetaWidthPercent} height={skeleton.metaLineHeight} />
        </View>
      </View>

      <SkeletonBox width={skeleton.titleWidthPercent} height={skeleton.titleLineHeight} />

      <SkeletonBox width="100%" height={skeleton.coverHeight} borderRadius={radii.md} />

      <SkeletonBox width={skeleton.bodyLine1WidthPercent} height={skeleton.textLineHeight} />
      <SkeletonBox width={skeleton.bodyLine2WidthPercent} height={skeleton.textLineHeight} />

      <View style={styles.statsRow}>
        <SkeletonBox width={skeleton.statBlockWidth} height={skeleton.textLineHeight} />
        <SkeletonBox width={skeleton.statBlockWidth} height={skeleton.textLineHeight} />
      </View>
    </View>
  );
}

export function FeedSkeleton() {
  const skeletonItems = Array.from({ length: FEED_CONFIG.skeletonItemCount }, (_, index) => index);

  return (
    <View style={styles.container}>
      {skeletonItems.map((index) => (
        <PostCardSkeleton key={index} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.sm,
  },
  card: {
    backgroundColor: colors.surface.default,
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.sm,
    borderWidth: borders.thin,
    borderColor: colors.border.subtle,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  authorTextBlock: {
    flex: 1,
    gap: spacing.xs,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
});
