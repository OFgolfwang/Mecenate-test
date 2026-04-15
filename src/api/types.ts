import { PostTier } from '@/constants';

export interface ApiAuthor {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio: string;
  subscribersCount: number;
  isVerified: boolean;
}

export interface ApiPost {
  id: string;
  author: ApiAuthor;
  title: string;
  body: string;
  preview: string;
  coverUrl: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  tier: PostTier;
  createdAt: string;
}

export interface ApiComment {
  id: string;
  postId: string;
  author: ApiAuthor;
  text: string;
  createdAt: string;
}

export interface ApiPaginatedResponse<TItem> {
  items: TItem[];
  nextCursor: string | null;
  hasMore: boolean;
}

export interface ApiErrorPayload {
  code: string;
  message: string;
}

export interface ApiErrorResponse {
  ok: false;
  error: ApiErrorPayload;
}

export type PostsResponse = ApiPaginatedResponse<ApiPost>;
export type CommentsResponse = ApiPaginatedResponse<ApiComment>;

export interface LikeToggleResult {
  postId: string;
  isLiked: boolean;
  likesCount: number;
}

export interface FeedQueryParams {
  limit?: number;
  cursor?: string;
  tier?: PostTier;
  simulate_error?: boolean;
}
