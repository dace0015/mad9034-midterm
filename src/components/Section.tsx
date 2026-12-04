import { Ionicons } from '@expo/vector-icons';
import { ComponentProps, ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import { colors, space } from '@/constants/theme';
import { AppText } from './AppText';

/** Section with an H4 title and optional caption. */
export function Section({ title, caption, children, right }: { title: string; caption?: string; children: ReactNode; right?: ReactNode }) {
  return (
    <View style={{ gap: space.sm }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' }}>
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="h4" accessibilityRole="header">
            {title}
          </AppText>
          {caption && (
            <AppText variant="bodySmall" color="textSecondary">
              {caption}
            </AppText>
          )}
        </View>
        {right}
      </View>
      {children}
    </View>
  );
}

/** Icon + text line used for lists (home details, routine, checklist). */
export function IconRow({
  icon,
  label,
  value,
  iconColor = colors.sage,
}: {
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
  value?: string;
  iconColor?: string;
}) {
  return (
    <View style={styles.row}>
      <View style={styles.iconWrap}>
        <Ionicons name={icon} size={18} color={iconColor} />
      </View>
      <View style={{ flex: 1 }}>
        <AppText variant={value ? 'label' : 'body'}>{label}</AppText>
        {value && (
          <AppText variant="bodySmall" color="textSecondary">
            {value}
          </AppText>
        )}
      </View>
    </View>
  );
}

export function Divider() {
  return <View style={{ height: StyleSheet.hairlineWidth, backgroundColor: colors.border }} />;
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.sageTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
