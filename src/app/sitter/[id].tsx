import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { DatePickerSheet } from '@/components/DatePickerSheet';
import { Icon } from '@/components/Icon';
import { Photo } from '@/components/Photo';
import { PriceBreakdown } from '@/components/PriceBreakdown';
import { IconButton } from '@/components/ScreenHeader';
import { IconRow, Section } from '@/components/Section';
import { colors, radius, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { getCareType, getSitter, matchFor, pet } from '@/data/mock';
import { useTrip } from '@/hooks/useTrip';

export default function SitterProfile() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const s = getSitter(id);
  const { careType, setCareType, setDates, petCare } = useApp();
  const [pickingDates, setPickingDates] = useState(false);
  const rateUnit = careType === 'day' ? 'day' : 'night';
  const trip = useTrip();
  const p = trip.price(s);
  const insets = useSafeAreaInsets();
  const match = matchFor(s, petCare);
  // Scroll position drives the app bar: hidden over the photo, fades in as the photo scrolls away.
  const [scrollY] = useState(() => new Animated.Value(0));
  const barOpacity = scrollY.interpolate({ inputRange: [heroHeight - 140, heroHeight - 80], outputRange: [0, 1], extrapolate: 'clamp' });

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <Animated.ScrollView
        contentContainerStyle={{ paddingBottom: space.xxxl }}
        scrollEventThrottle={16}
        onScroll={Animated.event([{ nativeEvent: { contentOffset: { y: scrollY } } }], { useNativeDriver: true })}>
        <Photo uri={s.photo} style={styles.hero} label={`Photo of ${s.name}`} />

        <View style={styles.content}>
          <View style={{ gap: space.xs }}>
            <View style={styles.badges}>
              <Badge label="Verified" icon="shield-checkmark-outline" />
              {s.anxiousDogExperience && <Badge label={s.experienceBadge} />}
            </View>
            <AppText variant="h2" accessibilityRole="header">
              {s.name}
            </AppText>
            <AppText variant="body" color="textSecondary">
              {s.headline}
            </AppText>
            <View style={styles.meta}>
              <Icon name="star" size={16} color={colors.text} />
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

          {match.total > 0 && (
            <Section
              title={`How ${s.firstName} fits ${pet.name}`}
              caption={`${match.met} of ${match.total} of ${pet.name}'s needs, from his profile`}>
              <Card style={{ gap: space.sm }}>
                {match.items.map((m) => (
                  <View key={m.id} style={styles.check}>
                    <Icon
                      name={m.ok ? 'checkmark-circle' : 'alert-circle-outline'}
                      size={20}
                      color={m.ok ? colors.sage : colors.warning}
                    />
                    <View style={{ flex: 1 }}>
                      <AppText variant="label">{m.label}</AppText>
                      <AppText variant="bodySmall" style={{ color: m.ok ? colors.textSecondary : colors.warning }}>
                        {m.note}
                      </AppText>
                    </View>
                  </View>
                ))}
              </Card>
            </Section>
          )}

          <Section title="About">
            <AppText variant="body">{s.about}</AppText>
          </Section>

          {s.anxiousExperience.length > 0 && (
            <Section title="Experience with anxious dogs">
              <Card style={{ gap: space.sm }}>
                {s.anxiousExperience.map((e) => (
                  <View key={e} style={styles.check}>
                    <Icon name="checkmark-circle" size={20} color={colors.sage} />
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
                <IconRow key={h.label} icon={h.icon} label={h.label} />
              ))}
            </View>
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
                      <Icon key={i} name="star" size={12} color={colors.brandCoral} />
                    ))}
                  </View>
                </View>
                <AppText variant="bodySmall">{r.text}</AppText>
              </Card>
            ))}
          </Section>

          {/* Without dates, the bottom bar already shows the rate and "Pick dates", so no price section here. */}
          {trip.datesChosen && (
            <Section title="Price for your stay" caption={`${getCareType(careType).label} · ${trip.info.datesLabel}`}>
              <Card>
                <PriceBreakdown sitter={s} care={careType} dates={trip.dates} />
              </Card>
            </Section>
          )}
        </View>
      </Animated.ScrollView>

      {/* App bar: stays pinned so "Go back" is always reachable. */}
      <Animated.View
        pointerEvents="none"
        style={[styles.appBar, { height: insets.top + 56, paddingTop: insets.top, opacity: barOpacity }]}>
        <AppText variant="h5" numberOfLines={1} style={styles.appBarTitle}>
          {s.name}
        </AppText>
      </Animated.View>
      <View style={[styles.back, { top: insets.top + 6 }]}>
        <IconButton icon="chevron-back" label="Go back" onPress={() => router.back()} filled />
      </View>

      <BottomBar>
        {/* Gentle heads-up, not a block: in testing, a sitter without this experience was picked on price alone (Dec 8). */}
        {!s.anxiousDogExperience && (
          <View style={styles.heads} accessibilityRole="text">
            <Icon name="alert-circle-outline" size={18} color={colors.warning} />
            <AppText variant="bodySmall" style={{ color: colors.warning, flex: 1 }}>
              {s.firstName} hasn&apos;t cared for anxious dogs before. A meet-and-greet can help you decide.
            </AppText>
          </View>
        )}
        {trip.datesChosen ? (
          <>
            <View style={styles.barRow}>
              <AppText variant="h4">${p.total} total</AppText>
              <AppText variant="caption" color="textSecondary" style={{ flex: 1 }}>
                {trip.info.shortDates} · {p.length}
              </AppText>
              <Pressable onPress={() => setPickingDates(true)} accessibilityRole="button" accessibilityLabel="Change dates" hitSlop={12}>
                <AppText variant="label" color="primary">
                  Change
                </AppText>
              </Pressable>
            </View>
            <View style={styles.barButtons}>
              {/* Booking straight away is allowed, but the meet-and-greet stays the recommended path. */}
              <Button
                label="Book now"
                variant="secondary"
                onPress={() => router.push({ pathname: '/review', params: { id: s.id } })}
                style={{ flex: 1, paddingHorizontal: space.sm }}
              />
              <Button
                label="Request meet-and-greet"
                onPress={() => router.push({ pathname: '/meet/[id]', params: { id: s.id } })}
                style={{ flex: 1.7, paddingHorizontal: space.sm }}
              />
            </View>
          </>
        ) : (
          // Reached from Home without picking dates: ask for them before showing a total.
          <View style={styles.barButtons}>
            <View style={{ flex: 1 }}>
              <AppText variant="h4">
                ${p.rate} / {rateUnit}
              </AppText>
              <AppText variant="caption" color="textSecondary">
                Pick dates for the total
              </AppText>
            </View>
            <Button label="Pick dates" icon="calendar-outline" onPress={() => setPickingDates(true)} style={{ flex: 1.2 }} />
          </View>
        )}
      </BottomBar>

      <DatePickerSheet
        visible={pickingDates}
        value={trip.datesChosen ? trip.dates : null}
        overnight={careType !== 'day'}
        careType={careType}
        onClose={() => setPickingDates(false)}
        onDone={(d, care) => {
          if (care) setCareType(care);
          setDates(d);
          setPickingDates(false);
        }}
      />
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

const heroHeight = 320;

const styles = StyleSheet.create({
  hero: { width: '100%', height: heroHeight },
  appBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    backgroundColor: colors.ivory,
    borderBottomColor: colors.border,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  appBarTitle: { textAlign: 'center', paddingHorizontal: 72 },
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
  reviewTop: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  initial: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.coralTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  heads: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    backgroundColor: colors.warningTint,
    borderRadius: radius.input,
    paddingHorizontal: space.sm,
    paddingVertical: space.xs,
    marginBottom: space.sm,
  },
  barRow: { flexDirection: 'row', alignItems: 'baseline', gap: space.xs, marginBottom: space.sm },
  barButtons: { flexDirection: 'row', gap: space.xs },
});
