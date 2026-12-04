import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, View } from 'react-native';

import { colors, radius, space } from '@/constants/theme';
import { Sitter } from '@/data/mock';
import { useTrip } from '@/hooks/useTrip';
import { AppText } from './AppText';
import { Badge } from './Badge';
import { Card } from './Card';
import { Photo } from './Photo';

type Props = { sitter: Sitter; onPress: () => void };

export function SitterCard({ sitter, onPress }: Props) {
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
      <Photo uri={sitter.photo} style={styles.photo} />
      <View style={styles.body}>
        <View style={styles.top}>
          <AppText variant="h4" style={{ flex: 1 }}>
            {sitter.name}
          </AppText>
          <View style={styles.rating}>
            <Ionicons name="star" size={14} color={colors.text} />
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
          <Badge label={sitter.experienceBadge} tone={sitter.anxiousDogExperience ? 'coral' : 'neutral'} />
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
  priceRow: { flexDirection: 'row', alignItems: 'baseline', gap: 4, marginTop: space.xs },
});
