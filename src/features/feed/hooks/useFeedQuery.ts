import { useInfiniteQuery, type InfiniteData } from '@tanstack/react-query';
import { useAuthStore } from '@/stores';
import { FEED_CONFIG } from '@/constants';
import type { PostsResponse } from '@/api/types';

export const FEED_QUERY_KEY = ['feed', 'posts'] as const;

export type FeedInfiniteData = InfiniteData<PostsResponse, string | undefined>;

interface UseFeedQueryOptions {
  simulateError?: boolean;
}

export function useFeedQuery({ simulateError = false }: UseFeedQueryOptions = {}) {
  const authStore = useAuthStore();

  return useInfiniteQuery({
    queryKey: FEED_QUERY_KEY,
    queryFn: ({ pageParam }: { pageParam: string | undefined }) =>
      authStore.postsEndpoints.fetchFeedPage({
        limit: FEED_CONFIG.pageSize,
        cursor: pageParam,
        simulate_error: simulateError || undefined,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) =>
      lastPage.hasMore ? (lastPage.nextCursor ?? undefined) : undefined,
    staleTime: FEED_CONFIG.staleTimeMs,
  });
}
