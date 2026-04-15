import React, { useState } from 'react';
import { Image, View, StyleSheet } from 'react-native';
import { colors, radii } from '@/theme';
import { FEED_CONFIG } from '@/constants';

interface PostCoverProps {
  coverUrl: string;
  postTitle: string;
}

export function PostCover({ coverUrl, postTitle }: PostCoverProps) {
  const [hasCoverLoadFailed, setHasCoverLoadFailed] = useState(false);

  if (hasCoverLoadFailed) {
    return <View style={styles.coverBase} />;
  }

  return (
    <Image
      source={{ uri: coverUrl }}
      style={styles.coverBase}
      resizeMode="cover"
      onError={() => setHasCoverLoadFailed(true)}
      accessibilityLabel={`Обложка поста: ${postTitle}`}
    />
  );
}

const styles = StyleSheet.create({
  coverBase: {
    width: '100%',
    aspectRatio: FEED_CONFIG.coverAspectRatio,
    borderRadius: radii.md,
    backgroundColor: colors.surface.raised,
  },
});
