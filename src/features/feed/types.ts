import { PostTier } from '@/constants';

export interface PostAuthorViewModel {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  isVerified: boolean;
}

export interface PostViewModel {
  id: string;
  author: PostAuthorViewModel;
  title: string;
  previewText: string;
  coverUrl: string;
  likesCount: number;
  commentsCount: number;
  isLiked: boolean;
  tier: PostTier;
  publishedAt: string;
}
