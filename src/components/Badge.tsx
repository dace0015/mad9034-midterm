import { Ionicons } from '@expo/vector-icons';
import { ComponentProps } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors, radius } from '@/constants/theme';
import { AppText } from './AppText';

type Tone = 'sage' | 'coral' | 'success' | 'warning' | 'neutral';

const tones: Record<Tone, { bg: string; fg: string }> = {
  sage: { bg: colors.sageTint, fg: colors.sage },
  coral: { bg: colors.coralTint, fg: colors.coralTintText },
  success: { bg: colors.successTint, fg: colors.success },
  warning: { bg: colors.warningTint, fg: colors.warning },
  neutral: { bg: colors.disabledBg, fg: colors.textSecondary },
};

type Props = { label: string; tone?: Tone; icon?: ComponentProps<typeof Ionicons>['name'] };

export function Badge({ label, tone = 'sage', icon }: Props) {
  const t = tones[tone];
  return (
    <View style={[styles.badge, { backgroundColor: t.bg }]}>
      {icon && <Ionicons name={icon} size={13} color={t.fg} />}
      <AppText variant="caption" style={{ color: t.fg, fontFamily: 'Inter_600SemiBold' }}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: radius.pill,
  },
});
