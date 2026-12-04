import { router } from 'expo-router';
import { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, screenPadding, space, touchTarget } from '@/constants/theme';
import { AppText } from './AppText';
import { Icon, IconName } from '@/components/Icon';

type Props = {
  title?: string;
  onBack?: () => void;
  showBack?: boolean;
  /** Replaces the back button, e.g. "Cancel" while editing. */
  left?: ReactNode;
  right?: ReactNode;
  transparent?: boolean;
};

/** Top navigation bar for pushed (flow) screens: back button + centered title. */
export function ScreenHeader({ title, onBack, showBack = true, left, right, transparent }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.bar,
        { paddingTop: insets.top + space.xxs },
        !transparent && { backgroundColor: colors.ivory, borderBottomColor: colors.border, borderBottomWidth: StyleSheet.hairlineWidth },
      ]}>
      <View style={styles.side}>
        {left ?? (showBack && <IconButton icon="chevron-back" label="Go back" onPress={onBack ?? (() => router.back())} filled={transparent} />)}
      </View>
      <AppText variant="h5" numberOfLines={1} style={styles.title}>
        {title}
      </AppText>
      <View style={[styles.side, { alignItems: 'flex-end' }]}>{right}</View>
    </View>
  );
}

export function IconButton({
  icon,
  label,
  onPress,
  filled,
}: {
  icon: IconName;
  label: string;
  onPress: () => void;
  filled?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      hitSlop={4}
      style={({ pressed }) => [styles.iconBtn, filled && styles.iconFilled, pressed && { opacity: 0.6 }]}>
      <Icon name={icon} size={22} color={colors.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: screenPadding - 8,
    paddingBottom: space.xs,
  },
  side: { width: 88 },
  title: { flex: 1, textAlign: 'center' },
  iconBtn: {
    width: touchTarget,
    height: touchTarget,
    borderRadius: touchTarget / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconFilled: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border },
});
