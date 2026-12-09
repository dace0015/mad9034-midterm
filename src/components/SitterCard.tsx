import { Pressable, StyleSheet, View } from 'react-native';

import { colors, radius, shadow, space, touchTarget } from '@/constants/theme';
import { pet, Sitter } from '@/data/mock';
import { useTrip } from '@/hooks/useTrip';
import { AppText } from './AppText';
import { Badge } from './Badge';
import { Card } from './Card';
import { Photo } from './Photo';
import { Icon } from '@/components/Icon';
import { MatchLine } from './MatchLine';

type Props = {
  sitter: Sitter;
  onPress: () => void;
  /** Shows a "Compare" toggle on the photo (Results). */
  compare?: { selected: boolean; onToggle: () => void };
  /** Shown instead of the match line, e.g. after Erin marked this sitter "Not a fit". */
  note?: string;
  /** Top of Results and fits all of Milo's needs. */
  bestFit?: boolean;
};

export function SitterCard({ sitter, onPress, compare, note, bestFit }: Props) {
  const trip = useTrip();
  const p = trip.price(sitter);
  const km = trip.distance(sitter);
  return (
    <Card
      onPress={onPress}
      padded={false}
      accessibilityLabel={`${sitter.name}, ${sitter.neighbourhood}, ${km} kilometres, rated ${sitter.rating}, ${
        trip.datesChosen ? `$${p.total} total for ${p.length}` : `$${p.rate} per ${p.unit}`
      }`}>
      <View>
        <Photo uri={sitter.photo} style={styles.photo} />
        {bestFit && (
          <View style={styles.bestFit}>
            <Badge label={`Best fit for ${pet.name}`} icon="heart-outline" />
          </View>
        )}
        {compare && (
          <Pressable
            onPress={compare.onToggle}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: compare.selected }}
            accessibilityLabel={`Compare ${sitter.name}`}
            hitSlop={8}
            style={styles.compareWrap}>
            <View style={[styles.compare, compare.selected && styles.compareOn]}>
              <Icon name={compare.selected ? 'checkmark' : 'add'} size={16} weight="semibold" color={compare.selected ? colors.white : colors.text} />
              <AppText variant="label" style={{ color: compare.selected ? colors.white : colors.text }}>
                {compare.selected ? 'Comparing' : 'Compare'}
              </AppText>
            </View>
          </Pressable>
        )}
      </View>
      <View style={styles.body}>
        <View style={styles.top}>
          <AppText variant="h4" style={{ flex: 1 }}>
            {sitter.name}
          </AppText>
          <View style={styles.rating}>
            <Icon name="star" size={14} color={colors.text} />
            <AppText variant="label">{sitter.rating.toFixed(1)}</AppText>
            <AppText variant="bodySmall" color="textSecondary">
              ({sitter.reviewCount})
            </AppText>
          </View>
        </View>
        <AppText variant="bodySmall" color="textSecondary">
          {sitter.neighbourhood} · {km} km away
        </AppText>
        <View style={styles.badges}>
          <Badge label="Verified" icon="shield-checkmark-outline" />
          <Badge label={sitter.experienceBadge} tone={sitter.anxiousDogExperience ? 'sage' : 'neutral'} />
        </View>
        <View style={{ marginTop: space.xxs }}>
          {note ? (
            <View style={styles.noteRow}>
              <Icon name="information-circle-outline" size={16} color={colors.textSecondary} />
              <AppText variant="label" color="textSecondary">
                {note}
              </AppText>
            </View>
          ) : (
            <MatchLine sitter={sitter} />
          )}
        </View>
        {trip.datesChosen ? (
          <View style={styles.priceRow}>
            <AppText variant="h4">${p.total} total</AppText>
            <AppText variant="bodySmall" color="textSecondary">
              · {p.length}, fees included
            </AppText>
          </View>
        ) : (
          // No dates yet (browsing from Home): show the rate, not a made-up total.
          <View style={styles.priceRow}>
            <AppText variant="h4">
              ${p.rate} / {p.unit}
            </AppText>
            <AppText variant="bodySmall" color="textSecondary">
              · pick dates for a total
            </AppText>
          </View>
        )}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%', height: 180, borderTopLeftRadius: radius.card, borderTopRightRadius: radius.card },
  body: { padding: space.md, gap: space.xxs + 2 },
  top: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  badges: { flexDirection: 'row', gap: space.xs, marginTop: space.xxs, flexWrap: 'wrap' },
  bestFit: { position: 'absolute', top: space.sm, left: space.sm, minHeight: 34, justifyContent: 'center' },
  compareWrap: { position: 'absolute', top: space.xs, right: space.xs, minHeight: touchTarget, justifyContent: 'center' },
  compare: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: space.sm,
    height: 34,
    borderRadius: radius.pill,
    backgroundColor: colors.surface,
    ...shadow,
  },
  compareOn: { backgroundColor: colors.primary },
  noteRow: { flexDirection: 'row', alignItems: 'center', gap: space.xxs + 2 },
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4, marginTop: space.xs },
});
