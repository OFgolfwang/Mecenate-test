import React, { useState } from 'react';
import { Image, View, Text, StyleSheet } from 'react-native';
import { colors, radii, typography } from '@/theme';

interface AvatarProps {
  imageUri: string;
  displayName: string;
  size: number;
}

function extractInitials(displayName: string): string {
  const nameParts = displayName.trim().split(' ');
  const firstInitial = nameParts[0]?.[0] ?? '';
  const secondInitial = nameParts[1]?.[0] ?? '';
  return (firstInitial + secondInitial).toUpperCase();
}

export function Avatar({ imageUri, displayName, size }: AvatarProps) {
  const [hasImageLoadFailed, setHasImageLoadFailed] = useState(false);

  const containerStyle = { width: size, height: size, borderRadius: size / 2 };
  const initialsStyle = { fontSize: size * 0.4 };

  if (hasImageLoadFailed) {
    return (
      <View style={[styles.fallbackContainer, containerStyle]}>
        <Text style={[styles.initials, initialsStyle]}>{extractInitials(displayName)}</Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri: imageUri }}
      style={[styles.image, containerStyle]}
      onError={() => setHasImageLoadFailed(true)}
      accessibilityLabel={displayName}
    />
  );
}

const styles = StyleSheet.create({
  image: {
    backgroundColor: colors.surface.raised,
  },
  fallbackContainer: {
    backgroundColor: colors.accent.brandMuted,
    alignItems: 'center',
    justifyContent: 'center',
  },
  initials: {
    color: colors.accent.brand,
    fontWeight: typography.fontWeight.semiBold,
  },
});
