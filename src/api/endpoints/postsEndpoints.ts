import { API_ENDPOINTS } from '@/constants';
import { ApiClient } from '../apiClient';
import {
  PostsResponse,
  LikeToggleResult,
  FeedQueryParams,
} from '../types';

export function createPostsEndpoints(apiClient: ApiClient) {
  function fetchFeedPage(params: FeedQueryParams): Promise<PostsResponse> {
    return apiClient.get<PostsResponse>(API_ENDPOINTS.posts.feed, {
      limit: params.limit,
      cursor: params.cursor,
      tier: params.tier,
      simulate_error: params.simulate_error,
    });
  }

  function togglePostLike(postId: string): Promise<LikeToggleResult> {
    return apiClient.post<LikeToggleResult>(API_ENDPOINTS.posts.like(postId));
  }

  return { fetchFeedPage, togglePostLike };
}

export type PostsEndpoints = ReturnType<typeof createPostsEndpoints>;
