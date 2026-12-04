import { Ionicons } from '@expo/vector-icons';
import { ComponentProps } from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { colors, radius, space } from '@/constants/theme';
import { AppText } from './AppText';

type Props = {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  icon?: ComponentProps<typeof Ionicons>['name'];
  /** Show a small × to remove (editable needs). */
  removable?: boolean;
};

export function Chip({ label, selected, onPress, icon, removable }: Props) {
  const fg = selected ? colors.coralTintText : colors.text;
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={removable ? 'button' : 'togglebutton'}
      accessibilityLabel={removable ? `Remove ${label}` : label}
      accessibilityState={{ selected }}
      hitSlop={6}
      style={({ pressed }) => [
        styles.chip,
        selected ? styles.selected : styles.default,
        pressed && { opacity: 0.8 },
      ]}>
      {selected && !removable && !icon && <Ionicons name="checkmark" size={16} color={fg} />}
      {icon && <Ionicons name={icon} size={16} color={fg} />}
      <AppText variant="label" style={{ color: fg }}>
        {label}
      </AppText>
      {removable && <Ionicons name="close" size={16} color={fg} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 36,
    paddingHorizontal: space.sm + 2,
    borderRadius: radius.pill,
    borderWidth: 1,
  },
  default: { backgroundColor: colors.surface, borderColor: colors.border },
  selected: { backgroundColor: colors.coralTint, borderColor: colors.primary },
});
