import { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, screenPadding, shadowStrong, space } from '@/constants/theme';

/**
 * Sticky action bar pinned to the bottom of flow screens.
 * `aboveTabBar`: the tab bar already covers the home indicator, so less padding is needed.
 */
export function BottomBar({ children, aboveTabBar }: { children: ReactNode; aboveTabBar?: boolean }) {
  const insets = useSafeAreaInsets();
  const bottom = aboveTabBar ? space.sm : Math.max(insets.bottom, space.md);
  return <View style={[styles.bar, { paddingBottom: bottom }]}>{children}</View>;
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingHorizontal: screenPadding,
    paddingTop: space.sm,
    ...shadowStrong,
  },
});
