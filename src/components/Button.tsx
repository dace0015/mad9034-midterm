import { Ionicons } from '@expo/vector-icons';
import { ComponentProps } from 'react';
import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { colors, pressedScale, radius, space, touchTarget } from '@/constants/theme';
import { AppText } from './AppText';

type Variant = 'primary' | 'secondary' | 'outline' | 'ghost';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  disabled?: boolean;
  icon?: ComponentProps<typeof Ionicons>['name'];
  size?: 'large' | 'small';
  style?: StyleProp<ViewStyle>;
  /** Force the pressed look (used on the Style guide). */
  forcePressed?: boolean;
  accessibilityHint?: string;
};

const palette: Record<Variant, { bg: string; bgPressed: string; text: 'white' | 'text' | 'primary' | 'sage'; border?: string }> = {
  primary: { bg: colors.primary, bgPressed: colors.primaryPressed, text: 'white' },
  secondary: { bg: colors.sage, bgPressed: colors.sagePressed, text: 'white' },
  outline: { bg: colors.surface, bgPressed: colors.ivory, text: 'text', border: colors.border },
  ghost: { bg: 'transparent', bgPressed: colors.coralTint, text: 'primary' },
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled,
  icon,
  size = 'large',
  style,
  forcePressed,
  accessibilityHint,
}: Props) {
  const p = palette[variant];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled }}
      style={({ pressed }) => {
        const isPressed = pressed || forcePressed;
        return [
          styles.base,
          size === 'small' && styles.small,
          { backgroundColor: disabled ? colors.disabledBg : isPressed ? p.bgPressed : p.bg },
          p.border && !disabled && { borderWidth: 1, borderColor: p.border },
          isPressed && !disabled && { transform: [{ scale: pressedScale }] },
          style,
        ];
      }}>
      <View style={styles.row}>
        {icon && (
          <Ionicons name={icon} size={18} color={disabled ? colors.textTertiary : colors[p.text]} />
        )}
        <AppText
          variant={size === 'small' ? 'label' : 'button'}
          color={disabled ? 'textTertiary' : p.text}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.85}>
          {label}
        </AppText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: 52,
    borderRadius: radius.button,
    paddingHorizontal: space.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  small: { minHeight: touchTarget, paddingHorizontal: space.md },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
});
