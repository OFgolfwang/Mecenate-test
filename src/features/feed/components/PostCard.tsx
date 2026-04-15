import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radii, typography, borders } from '@/theme';
import { PostTier } from '@/constants';
import { PostAuthor } from './PostAuthor';
import { PostCover } from './PostCover';
import { PostStats } from './PostStats';
import { PaidPostPlaceholder } from './PaidPostPlaceholder';
import type { PostViewModel } from '../types';

interface PostCardProps {
  post: PostViewModel;
  onLikePress: (postId: string) => void;
}

export function PostCard({ post, onLikePress }: PostCardProps) {
  const isPaidPost = post.tier === PostTier.Paid;

  return (
    <View style={styles.card}>
      <PostAuthor author={post.author} publishedAt={post.publishedAt} />

      <Text style={styles.title} numberOfLines={2}>
        {post.title}
      </Text>

      {post.coverUrl ? <PostCover coverUrl={post.coverUrl} postTitle={post.title} /> : null}

      {isPaidPost ? (
        <PaidPostPlaceholder />
      ) : (
        <Text style={styles.previewText} numberOfLines={3}>
          {post.previewText}
        </Text>
      )}

      <PostStats
        likesCount={post.likesCount}
        commentsCount={post.commentsCount}
        isLiked={post.isLiked}
        onLikePress={() => onLikePress(post.id)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface.default,
    borderRadius: radii.lg,
    padding: spacing.md,
    gap: spacing.sm,
    borderWidth: borders.thin,
    borderColor: colors.border.subtle,
  },
  title: {
    ...typography.preset.heading,
    color: colors.text.primary,
  },
  previewText: {
    ...typography.preset.body,
    color: colors.text.secondary,
  },
});
