import { Pressable, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

import { ColorName, colors, pressedScale, radius, space, touchTarget } from '@/constants/theme';
import { AppText } from './AppText';
import { Icon, IconName } from '@/components/Icon';

/** Coral always means "you can tap this": solid = the main action, outlined = another option. Green is never a button. */
type Variant = 'primary' | 'secondary' | 'ghost';

type Props = {
  label: string;
  onPress?: () => void;
  variant?: Variant;
  disabled?: boolean;
  icon?: IconName;
  size?: 'large' | 'small';
  style?: StyleProp<ViewStyle>;
  /** Force the pressed look (used on the Style guide). */
  forcePressed?: boolean;
  accessibilityHint?: string;
};

const palette: Record<Variant, { bg: string; bgPressed: string; text: ColorName; textPressed: ColorName; border?: string }> = {
  primary: { bg: colors.primary, bgPressed: colors.primaryPressed, text: 'white', textPressed: 'white' },
  secondary: { bg: colors.surface, bgPressed: colors.coralTint, text: 'primary', textPressed: 'coralTintText', border: colors.primary },
  ghost: { bg: 'transparent', bgPressed: colors.coralTint, text: 'primary', textPressed: 'coralTintText' },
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
      {({ pressed }) => {
        const fg: ColorName = disabled ? 'textTertiary' : pressed || forcePressed ? p.textPressed : p.text;
        return (
          <View style={styles.row}>
            {icon && <Icon name={icon} size={18} color={colors[fg]} />}
            <AppText
              variant={size === 'small' ? 'label' : 'button'}
              color={fg}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.85}>
              {label}
            </AppText>
          </View>
        );
      }}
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
