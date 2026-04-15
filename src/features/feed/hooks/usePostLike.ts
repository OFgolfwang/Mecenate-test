import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useObserver } from 'mobx-react-lite';
import { useAuthStore, useFeedUIStore } from '@/stores';
import { FEED_QUERY_KEY } from './useFeedQuery';

interface UsePostLikeOptions {
  postId: string;
  currentlyLiked: boolean;
}

export function usePostLike({ postId, currentlyLiked }: UsePostLikeOptions) {
  const authStore = useAuthStore();
  const feedUIStore = useFeedUIStore();
  const queryClient = useQueryClient();

  const { mutate: toggleLike, isPending } = useMutation({
    mutationFn: () => authStore.postsEndpoints.togglePostLike(postId),
    onMutate: () => {
      feedUIStore.applyOptimisticLike(postId, currentlyLiked);
    },
    onError: () => {
      feedUIStore.revertOptimisticLike(postId);
    },
    onSuccess: () => {
      feedUIStore.resolveOptimisticLike(postId);
      queryClient.invalidateQueries({ queryKey: FEED_QUERY_KEY });
    },
  });

  return { toggleLike, isPending };
}

export function usePostLikeState(postId: string, serverIsLiked: boolean, serverLikesCount: number) {
  const feedUIStore = useFeedUIStore();

  return useObserver(() => {
    const { isLiked, likeDelta } = feedUIStore.resolveOptimisticLikeState(postId, serverIsLiked);
    return {
      isLiked,
      likesCount: serverLikesCount + likeDelta,
    };
  });
}
