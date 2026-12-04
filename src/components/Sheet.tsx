import { ReactNode } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { colors, radius, space } from '@/constants/theme';
import { AppText } from './AppText';

type Props = {
  visible: boolean;
  onClose: () => void;
  /** Runs each time the sheet opens (e.g. to reset a draft). */
  onShow?: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
};

/** Bottom sheet: slides up over a dimmed background, 24 radius on the top corners (see Style guide). */
export function Sheet({ visible, onClose, onShow, title, subtitle, children }: Props) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose} onShow={onShow}>
      <Pressable style={styles.overlay} onPress={onClose} accessibilityLabel="Close" accessibilityRole="button" />
      <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, space.lg) }]}>
        <View style={styles.grabber} />
        <View style={{ gap: space.xxs }}>
          <AppText variant="h3" accessibilityRole="header">
            {title}
          </AppText>
          {subtitle && (
            <AppText variant="bodySmall" color="textSecondary">
              {subtitle}
            </AppText>
          )}
        </View>
        {children}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, backgroundColor: colors.overlay },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    paddingHorizontal: space.lg,
    paddingTop: space.sm,
    gap: space.md,
  },
  grabber: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: colors.border, marginBottom: space.xs },
});
