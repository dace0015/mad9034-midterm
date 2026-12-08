import { useEffect, useState } from 'react';
import { AccessibilityInfo, Animated, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Icon, IconName } from '@/components/Icon';
import { colors, radius, screenPadding, shadowStrong, space } from '@/constants/theme';

/**
 * Short confirmation that slides up from the bottom, then fades away on its own.
 * Change `id` (e.g. a timestamp) to show it again with the same message.
 */
export function Toast({ message, id, onHide, icon = 'checkmark-circle' }: { message: string; id: number; onHide: () => void; icon?: IconName }) {
  const insets = useSafeAreaInsets();
  const [anim] = useState(() => new Animated.Value(0));

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility(message);
    anim.setValue(0);
    const run = Animated.sequence([
      Animated.timing(anim, { toValue: 1, duration: 220, useNativeDriver: true }),
      Animated.delay(2400),
      Animated.timing(anim, { toValue: 0, duration: 220, useNativeDriver: true }),
    ]);
    run.start(({ finished }) => finished && onHide());
    return () => run.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityLiveRegion="polite"
      style={[
        styles.toast,
        {
          bottom: Math.max(insets.bottom, space.md) + space.xs,
          opacity: anim,
          transform: [{ translateY: anim.interpolate({ inputRange: [0, 1], outputRange: [16, 0] }) }],
        },
      ]}>
      <Icon name={icon} size={20} color={colors.successTint} />
      <AppText variant="label" color="surface" style={{ flex: 1 }}>
        {message}
      </AppText>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  toast: {
    position: 'absolute',
    left: screenPadding,
    right: screenPadding,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderRadius: radius.button,
    backgroundColor: colors.text,
    ...shadowStrong,
  },
});
