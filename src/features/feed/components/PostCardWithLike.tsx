import React from 'react';
import { usePostLike, usePostLikeState } from '../hooks';
import { PostCard } from './PostCard';
import type { PostViewModel } from '../types';

interface PostCardWithLikeProps {
  post: PostViewModel;
}

export function PostCardWithLike({ post }: PostCardWithLikeProps) {
  const { isLiked, likesCount } = usePostLikeState(post.id, post.isLiked, post.likesCount);
  const { toggleLike } = usePostLike({ postId: post.id, currentlyLiked: isLiked });

  const postWithOptimisticState: PostViewModel = {
    ...post,
    isLiked,
    likesCount,
  };

  return <PostCard post={postWithOptimisticState} onLikePress={() => toggleLike()} />;
}
