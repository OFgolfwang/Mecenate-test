import { makeAutoObservable } from 'mobx';

export class FeedUIStore {
  isRefreshing: boolean = false;
  optimisticLikedPostIds: Set<string> = new Set();
  optimisticUnlikedPostIds: Set<string> = new Set();

  constructor() {
    makeAutoObservable(this);
  }

  setRefreshing(refreshing: boolean): void {
    this.isRefreshing = refreshing;
  }

  applyOptimisticLike(postId: string, currentlyLiked: boolean): void {
    if (currentlyLiked) {
      this.optimisticLikedPostIds.delete(postId);
      this.optimisticUnlikedPostIds.add(postId);
    } else {
      this.optimisticUnlikedPostIds.delete(postId);
      this.optimisticLikedPostIds.add(postId);
    }
  }

  revertOptimisticLike(postId: string): void {
    this.optimisticLikedPostIds.delete(postId);
    this.optimisticUnlikedPostIds.delete(postId);
  }

  resolveOptimisticLike(postId: string): void {
    this.optimisticLikedPostIds.delete(postId);
    this.optimisticUnlikedPostIds.delete(postId);
  }

  resolveOptimisticLikeState(
    postId: string,
    serverIsLiked: boolean,
  ): { isLiked: boolean; likeDelta: number } {
    if (this.optimisticLikedPostIds.has(postId)) {
      return { isLiked: true, likeDelta: serverIsLiked ? 0 : 1 };
    }
    if (this.optimisticUnlikedPostIds.has(postId)) {
      return { isLiked: false, likeDelta: serverIsLiked ? -1 : 0 };
    }
    return { isLiked: serverIsLiked, likeDelta: 0 };
  }
}
