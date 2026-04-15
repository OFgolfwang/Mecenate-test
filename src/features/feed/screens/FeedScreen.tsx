import React, { useCallback } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  View,
  Text,
  type ListRenderItem,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borders } from '@/theme';
import { FEED_CONFIG } from '@/constants';
import {
  PostCardWithLike,
  FeedSkeleton,
  FeedErrorState,
  FeedFooterLoader,
} from '../components';
import { useFeedQuery, useFeedPostViewModels, useFeedRefresh } from '../hooks';
import type { PostViewModel } from '../types';

function FeedHeader() {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Лента</Text>
    </View>
  );
}

function FeedItemSeparator() {
  return <View style={styles.separator} />;
}

export function FeedScreen() {
  const {
    data: feedPages,
    isLoading,
    isError,
    error,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useFeedQuery();

  const postViewModels = useFeedPostViewModels(feedPages);
  const { isRefreshing, startRefresh } = useFeedRefresh();

  const handleEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const renderPostCard: ListRenderItem<PostViewModel> = useCallback(
    ({ item: post }) => <PostCardWithLike post={post} />,
    [],
  );

  const extractPostId = useCallback((post: PostViewModel) => post.id, []);

  function renderFeedContent() {
    if (isLoading) {
      return (
        <View style={styles.skeletonContainer}>
          <FeedSkeleton />
        </View>
      );
    }

    if (isError) {
      return <FeedErrorState error={error} onRetry={refetch} />;
    }

    return (
      <FlatList
        data={postViewModels}
        renderItem={renderPostCard}
        keyExtractor={extractPostId}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={FeedItemSeparator}
        ListFooterComponent={<FeedFooterLoader isVisible={isFetchingNextPage} />}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={startRefresh}
            tintColor={colors.accent.brand}
            colors={[colors.accent.brand]}
          />
        }
        onEndReached={handleEndReached}
        onEndReachedThreshold={FEED_CONFIG.endReachedThreshold}
        showsVerticalScrollIndicator={false}
      />
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <FeedHeader />
      {renderFeedContent()}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderBottomWidth: borders.thin,
    borderBottomColor: colors.border.subtle,
  },
  headerTitle: {
    ...typography.preset.title,
    color: colors.text.primary,
  },
  listContent: {
    padding: spacing.md,
    paddingBottom: spacing.xxl,
  },
  separator: {
    height: spacing.sm,
  },
  skeletonContainer: {
    padding: spacing.md,
  },
});
