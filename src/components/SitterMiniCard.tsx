import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, pressedScale, radius, shadow, space } from '@/constants/theme';
import { Sitter } from '@/data/mock';
import { useTrip } from '@/hooks/useTrip';
import { AppText } from './AppText';
import { Photo } from './Photo';

type Props = { sitter: Sitter; onPress: () => void };

/** Small photo card for horizontal carousels (e.g. "Sitters near Glebe" on Home). */
export function SitterMiniCard({ sitter, onPress }: Props) {
  const km = useTrip().distance(sitter);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${sitter.name}, rated ${sitter.rating}, ${km} kilometres away. View profile`}
      style={({ pressed }) => [styles.card, pressed && { transform: [{ scale: pressedScale }] }]}>
      <Photo uri={sitter.photo} style={styles.photo} />
      <View style={styles.body}>
        <AppText variant="h6" numberOfLines={1}>
          {sitter.name}
        </AppText>
        <View style={styles.meta}>
          <Ionicons name="star" size={12} color={colors.text} />
          <AppText variant="caption">{sitter.rating.toFixed(1)}</AppText>
          <AppText variant="caption" color="textSecondary" numberOfLines={1} style={{ flexShrink: 1 }}>
            · {km} km
          </AppText>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 156,
    backgroundColor: colors.surface,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  photo: { width: '100%', height: 120, borderTopLeftRadius: radius.card, borderTopRightRadius: radius.card },
  body: { padding: space.sm, gap: 2 },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 3 },
});
