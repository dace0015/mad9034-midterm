import { Image, ImageStyle } from 'expo-image';
import { useState } from 'react';
import { StyleProp, StyleSheet, View } from 'react-native';

import { colors } from '@/constants/theme';
import { Icon } from '@/components/Icon';

type Props = { uri: string; style?: StyleProp<ImageStyle>; label?: string };

/** Remote photo with a soft branded placeholder if it can't load (e.g. offline). */
export function Photo({ uri, style, label }: Props) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <View
        style={[styles.fallback, style as object]}
        accessible={!!label}
        accessibilityRole="image"
        accessibilityLabel={label}>
        <Icon name="paw-outline" size={28} color={colors.brandCoral} />
      </View>
    );
  }
  return (
    <Image
      source={{ uri }}
      style={[{ backgroundColor: colors.coralTint }, style]}
      contentFit="cover"
      transition={250}
      onError={() => setFailed(true)}
      accessible={!!label}
      accessibilityLabel={label}
    />
  );
}

const styles = StyleSheet.create({
  fallback: { backgroundColor: colors.coralTint, alignItems: 'center', justifyContent: 'center' },
});
