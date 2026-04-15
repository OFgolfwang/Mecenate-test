import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Avatar } from '@/shared/ui';
import { colors, spacing, typography } from '@/theme';
import { FEED_CONFIG } from '@/constants';
import { formatRelativeDate } from '@/shared/lib';
import type { PostAuthorViewModel } from '../types';

interface PostAuthorProps {
  author: PostAuthorViewModel;
  publishedAt: string;
}

export function PostAuthor({ author, publishedAt }: PostAuthorProps) {
  return (
    <View style={styles.container}>
      <Avatar
        imageUri={author.avatarUrl}
        displayName={author.displayName}
        size={FEED_CONFIG.authorAvatarSize}
      />
      <View style={styles.nameBlock}>
        <View style={styles.displayNameRow}>
          <Text style={styles.displayName} numberOfLines={1}>
            {author.displayName}
          </Text>
          {author.isVerified && (
            <Text style={styles.verifiedBadge}>✓</Text>
          )}
        </View>
        <Text style={styles.metaLine}>
          @{author.username} · {formatRelativeDate(publishedAt)}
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
  },
  nameBlock: {
    flex: 1,
    gap: spacing.xxs,
  },
  displayNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  displayName: {
    ...typography.preset.username,
    color: colors.text.primary,
    flexShrink: 1,
  },
  verifiedBadge: {
    color: colors.accent.verified,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
  },
  metaLine: {
    ...typography.preset.caption,
    color: colors.text.secondary,
  },
});
