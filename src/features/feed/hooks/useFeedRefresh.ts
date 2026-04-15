import { useState, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { FEED_QUERY_KEY } from './useFeedQuery';

export function useFeedRefresh() {
  const queryClient = useQueryClient();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const startRefresh = useCallback(async () => {
    setIsRefreshing(true);
    await queryClient.resetQueries({ queryKey: FEED_QUERY_KEY });
    setIsRefreshing(false);
  }, [queryClient]);

  return { isRefreshing, startRefresh };
}
