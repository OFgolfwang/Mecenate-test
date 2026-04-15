import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, typography, opacity } from '@/theme';
import { formatStatCount } from '@/shared/lib';

interface PostStatsProps {
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  onLikePress: () => void;
}

export function PostStats({ likesCount, commentsCount, isLiked, onLikePress }: PostStatsProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.statButton}
        onPress={onLikePress}
        activeOpacity={opacity.statPress}
        accessibilityLabel={isLiked ? 'Убрать лайк' : 'Поставить лайк'}
        accessibilityRole="button"
      >
        <Text style={[styles.likeIcon, isLiked && styles.likeIconActive]}>
          {isLiked ? '♥' : '♡'}
        </Text>
        <Text style={[styles.statCount, isLiked && styles.statCountLiked]}>
          {formatStatCount(likesCount)}
        </Text>
      </TouchableOpacity>

      <View style={styles.statButton}>
        <Text style={styles.commentIcon}>💬</Text>
        <Text style={styles.statCount}>{formatStatCount(commentsCount)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: spacing.md,
    alignItems: 'center',
  },
  statButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
  },
  likeIcon: {
    fontSize: typography.fontSize.lg,
    color: colors.text.secondary,
  },
  likeIconActive: {
    color: colors.accent.like,
  },
  commentIcon: {
    fontSize: typography.fontSize.md,
  },
  statCount: {
    ...typography.preset.stat,
    color: colors.text.secondary,
  },
  statCountLiked: {
    color: colors.accent.like,
  },
});
