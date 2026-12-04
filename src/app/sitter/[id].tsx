import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Photo } from '@/components/Photo';
import { PriceBreakdown } from '@/components/PriceBreakdown';
import { IconButton } from '@/components/ScreenHeader';
import { IconRow, Section } from '@/components/Section';
import { colors, radius, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { getSitter, pet } from '@/data/mock';
import { useTrip } from '@/hooks/useTrip';

export default function SitterProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const s = getSitter(id);
  const { careType } = useApp();
  const trip = useTrip();
  const p = trip.price(s);
  const insets = useSafeAreaInsets();
  const hasOtherDogs = s.home.some((h) => h.label.includes('dogs live'));

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScrollView contentContainerStyle={{ paddingBottom: space.xxxl }}>
        <View>
          <Photo uri={s.photo} style={styles.hero} label={`Photo of ${s.name}`} />
          <View style={[styles.back, { top: insets.top + space.xs }]}>
            <IconButton icon="chevron-back" label="Go back" onPress={() => router.back()} filled />
          </View>
        </View>

        <View style={styles.content}>
          <View style={{ gap: space.xs }}>
            <View style={styles.badges}>
              <Badge label="Verified" icon="shield-checkmark-outline" />
              {s.anxiousDogExperience && <Badge label={s.experienceBadge} tone="coral" />}
            </View>
            <AppText variant="h2" accessibilityRole="header">
              {s.name}
            </AppText>
            <AppText variant="body" color="textSecondary">
              {s.headline}
            </AppText>
            <View style={styles.meta}>
              <Ionicons name="star" size={16} color={colors.text} />
              <AppText variant="label">
                {s.rating.toFixed(1)} · {s.reviewCount} reviews
              </AppText>
              <AppText variant="bodySmall" color="textSecondary">
                · {s.neighbourhood}, {trip.distance(s)} km
              </AppText>
            </View>
          </View>

          <View style={styles.stats}>
            <Stat value={`${s.repeatClients}`} label="Repeat clients" />
            <Stat value={s.responseTime.replace('Usually replies within ', '< ')} label="Reply time" />
            <Stat value="Free" label="Meet-and-greet" />
          </View>

          <Section title="About">
            <AppText variant="body">{s.about}</AppText>
          </Section>

          {s.anxiousExperience.length > 0 && (
            <Section title="Experience with anxious dogs">
              <Card style={{ gap: space.sm }}>
                {s.anxiousExperience.map((e) => (
                  <View key={e} style={styles.check}>
                    <Ionicons name="checkmark-circle" size={20} color={colors.sage} />
                    <AppText variant="bodySmall" style={{ flex: 1 }}>
                      {e}
                    </AppText>
                  </View>
                ))}
              </Card>
            </Section>
          )}

          <Section title="Home details">
            <Photo uri={s.homePhoto} style={styles.homePhoto} label={`${s.firstName}'s home`} />
            <View style={{ gap: space.sm }}>
              {s.home.map((h) => (
                <IconRow key={h.label} icon={h.icon as never} label={h.label} />
              ))}
            </View>
            {hasOtherDogs && (
              <View style={styles.note}>
                <Ionicons name="information-circle-outline" size={18} color={colors.warning} />
                <AppText variant="bodySmall" style={{ flex: 1, color: colors.warning }}>
                  You noted {pet.name} prefers no other dogs.
                </AppText>
              </View>
            )}
          </Section>

          <Section title={`Reviews · ${s.rating.toFixed(1)}`} caption={`${s.reviewCount} reviews from pet owners`}>
            {s.reviews.map((r) => (
              <Card key={r.author} style={{ gap: space.xs }}>
                <View style={styles.reviewTop}>
                  <View style={styles.initial}>
                    <AppText variant="label" color="coralTintText">
                      {r.author[0]}
                    </AppText>
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText variant="label">{r.author}</AppText>
                    <AppText variant="caption" color="textSecondary">
                      {r.date}
                    </AppText>
                  </View>
                  <View style={{ flexDirection: 'row' }} accessibilityLabel={`${r.rating} stars`}>
                    {Array.from({ length: r.rating }).map((_, i) => (
                      <Ionicons key={i} name="star" size={12} color={colors.brandCoral} />
                    ))}
                  </View>
                </View>
                <AppText variant="bodySmall">{r.text}</AppText>
              </Card>
            ))}
          </Section>

          <Section title="Price for your stay" caption={trip.info.datesLabel}>
            <Card>
              <PriceBreakdown sitter={s} care={careType} dates={trip.dates} />
            </Card>
          </Section>
        </View>
      </ScrollView>

      <BottomBar>
        <View style={styles.barRow}>
          <AppText variant="h4">${p.total} total</AppText>
          <AppText variant="caption" color="textSecondary">
            {trip.info.shortDates} · {p.length}
          </AppText>
        </View>
        <View style={styles.barButtons}>
          {/* Booking straight away is allowed, but the meet-and-greet stays the recommended path. */}
          <Button
            label="Book now"
            variant="outline"
            onPress={() => router.push({ pathname: '/review', params: { id: s.id } })}
            style={{ flex: 1, paddingHorizontal: space.sm }}
          />
          <Button
            label="Request meet-and-greet"
            onPress={() => router.push({ pathname: '/meet/[id]', params: { id: s.id } })}
            style={{ flex: 1.7, paddingHorizontal: space.sm }}
          />
        </View>
      </BottomBar>
    </View>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.stat}>
      <AppText variant="h5">{value}</AppText>
      <AppText variant="caption" color="textSecondary">
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { width: '100%', height: 320 },
  back: { position: 'absolute', left: screenPadding - 4 },
  content: { padding: screenPadding, gap: space.xl },
  badges: { flexDirection: 'row', gap: space.xs },
  meta: { flexDirection: 'row', alignItems: 'center', gap: 4, flexWrap: 'wrap' },
  stats: {
    flexDirection: 'row',
    backgroundColor: colors.surface,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.border,
    paddingVertical: space.sm,
  },
  stat: { flex: 1, alignItems: 'center', gap: 2 },
  check: { flexDirection: 'row', gap: space.xs, alignItems: 'flex-start' },
  homePhoto: { width: '100%', height: 180, borderRadius: radius.card },
  note: {
    flexDirection: 'row',
    gap: space.xs,
    padding: space.sm,
    backgroundColor: colors.warningTint,
    borderRadius: radius.input,
  },
  reviewTop: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  initial: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.coralTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  barRow: { flexDirection: 'row', alignItems: 'baseline', gap: space.xs, marginBottom: space.sm },
  barButtons: { flexDirection: 'row', gap: space.xs },
});
