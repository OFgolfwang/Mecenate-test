import { useMemo } from 'react';
import type { ApiPost } from '@/api/types';
import type { FeedInfiniteData } from './useFeedQuery';
import type { PostViewModel } from '../types';

function toPostViewModel(apiPost: ApiPost): PostViewModel {
  return {
    id: apiPost.id,
    author: {
      id: apiPost.author.id,
      username: apiPost.author.username,
      displayName: apiPost.author.displayName,
      avatarUrl: apiPost.author.avatarUrl,
      isVerified: apiPost.author.isVerified,
    },
    title: apiPost.title,
    previewText: apiPost.preview,
    coverUrl: apiPost.coverUrl,
    likesCount: apiPost.likesCount,
    commentsCount: apiPost.commentsCount,
    isLiked: apiPost.isLiked,
    tier: apiPost.tier,
    publishedAt: apiPost.createdAt,
  };
}

export function useFeedPostViewModels(
  infiniteData: FeedInfiniteData | undefined,
): PostViewModel[] {
  return useMemo(() => {
    if (!infiniteData) return [];
    return infiniteData.pages.flatMap((page) => page.items.map(toPostViewModel));
  }, [infiniteData]);
}
