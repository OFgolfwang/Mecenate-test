export { createApiClient } from './apiClient';
export type { ApiClient, ApiClientConfig } from './apiClient';

export { createPostsEndpoints } from './endpoints/postsEndpoints';
export type { PostsEndpoints } from './endpoints/postsEndpoints';

export { ApiRequestError, NetworkError, isApiRequestError, isNetworkError } from './errors';

export type {
  ApiAuthor,
  ApiPost,
  ApiComment,
  ApiPaginatedResponse,
  ApiErrorPayload,
  ApiErrorResponse,
  PostsResponse,
  CommentsResponse,
  LikeToggleResult,
  FeedQueryParams,
} from './types';
