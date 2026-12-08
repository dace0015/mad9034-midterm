import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Photo } from '@/components/Photo';
import { Section } from '@/components/Section';
import { colors, radius, screenPadding, space } from '@/constants/theme';
import { slotFor, useApp } from '@/context/AppContext';
import { getSitter, pet, priceFor, stayFor } from '@/data/mock';
import { latestUpdate } from '@/data/stay';
import { datesInfo, dayLabel } from '@/data/trip';

export default function Bookings() {
  const insets = useSafeAreaInsets();
  const { booking, meet, meetUpdate, clearMeetUpdate, testRun } = useApp();
  const live = booking?.stay;
  const newUpdate = live && !live.seen;
  const empty = !booking && !meet;

  return (
    <ScrollView
      key={testRun}
      style={{ backgroundColor: colors.ivory, marginTop: insets.top }}
      contentContainerStyle={[styles.content, { paddingTop: space.md }]}>
      <AppText variant="h1" accessibilityRole="header">
        Bookings
      </AppText>

      {empty && (
        <View style={styles.empty}>
          <View style={styles.emptyIcon}>
            <Icon name="calendar-outline" size={36} color={colors.brandCoral} />
          </View>
          <AppText variant="h4" align="center">
            No bookings yet
          </AppText>
          <AppText variant="body" color="textSecondary" align="center">
            When you book a meet-and-greet or a stay for {pet.name}, it will show up here.
          </AppText>
          <Button label="Find care" onPress={() => router.navigate('/search')} style={{ alignSelf: 'stretch' }} />
        </View>
      )}

      {booking && (
        <Section title={live ? 'Happening now' : 'Upcoming'}>
          {(() => {
            const s = getSitter(booking.sitterId);
            const stay = stayFor(booking.careType, s, booking.dates, booking.areaId);
            return (
              <Card padded={false} accessibilityLabel={`${stay.title} with ${s.name}`}>
                <Photo uri={s.homePhoto} style={styles.cover} />
                <View style={styles.body}>
                  {live ? (
                    <Badge label="Day 2 of 3" tone="success" icon="paw-outline" />
                  ) : (
                    <Badge label="Confirmed" tone="success" icon="checkmark-circle-outline" />
                  )}
                  <AppText variant="h4">
                    {stay.title} with {s.firstName}
                  </AppText>
                  <AppText variant="bodySmall" color="textSecondary">
                    {datesInfo(booking.dates).datesLabel} · {stay.length}
                  </AppText>
                  <AppText variant="bodySmall" color="textSecondary">
                    {stay.placeLabel} · ${priceFor(s, booking.careType, booking.dates).total} total · {booking.reference}
                  </AppText>
                  <View style={styles.actions}>
                    <Button
                      label="Message"
                      size="small"
                      variant="secondary"
                      icon="chatbubble-ellipses-outline"
                      onPress={() => router.push({ pathname: '/chat/[id]', params: { id: s.id } })}
                      style={{ flex: 1 }}
                    />
                    <Button
                      label="Care plan"
                      size="small"
                      variant="secondary"
                      icon="document-text-outline"
                      onPress={() => router.push('/pet')}
                      style={{ flex: 1 }}
                    />
                  </View>
                </View>
                <Pressable
                  onPress={() => router.push('/stay')}
                  accessibilityRole="button"
                  accessibilityLabel={`Stay updates. ${live ? (newUpdate ? 'New update' : 'Last update') : `Starting ${dayLabel(booking.dates.start)}`}`}
                  style={({ pressed }) => [styles.updates, newUpdate && { backgroundColor: colors.coralTint }, pressed && { backgroundColor: colors.ivory }]}>
                  <View style={styles.updatesIcon}>
                    <Icon name="camera-outline" size={20} color={colors.sage} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText variant="label">Stay updates</AppText>
                    <AppText variant="caption" color="textSecondary">
                      {live ? `${newUpdate ? 'New' : 'Last'} update · ${latestUpdate(live).time}` : `Starting ${dayLabel(booking.dates.start)}`}
                    </AppText>
                  </View>
                  {newUpdate && <View style={styles.newDot} />}
                  <Icon name="chevron-forward" size={18} color={colors.textTertiary} />
                </Pressable>
              </Card>
            );
          })()}
        </Section>
      )}

      {meet && (
        <Section title={meet.status === 'completed' ? 'Past' : 'Meet-and-greet'}>
          {(() => {
            const s = getSitter(meet.sitterId);
            const slot = slotFor(meet.slotId);
            const badge =
              meet.status === 'completed' ? (
                <Badge label="Completed" tone="sage" icon="checkmark-done-outline" />
              ) : meet.status === 'confirmed' ? (
                <Badge label="Confirmed" tone="success" />
              ) : (
                <Badge label="Requested" tone="warning" icon="time-outline" />
              );
            const isNew = meetUpdate && meet.status === 'confirmed';
            const hint =
              meet.status === 'requested'
                ? `Request sent · ${s.firstName} ${s.responseTime.replace('Usually', 'usually')}`
                : meet.status === 'confirmed'
                  ? 'Tap to get ready, then tell us how it went'
                  : null;
            return (
              <Card
                onPress={() => {
                  clearMeetUpdate();
                  router.push('/meeting');
                }}
                style={isNew && styles.newCard}
                accessibilityLabel={`Meet-and-greet with ${s.name}${isNew ? `. New: ${s.firstName} confirmed` : ''}`}>
                {isNew && (
                  <View style={styles.newRow}>
                    <View style={styles.newDot} />
                    <AppText variant="label" color="coralTintText">
                      New · {s.firstName} confirmed your meet-and-greet
                    </AppText>
                  </View>
                )}
                <View style={styles.row}>
                  <Photo uri={s.photo} style={styles.avatar} />
                  <View style={{ flex: 1, gap: 4 }}>
                    {badge}
                    <AppText variant="h5">Meet-and-greet with {s.firstName}</AppText>
                    <AppText variant="bodySmall" color="textSecondary">
                      {slot.day} · {slot.time}
                    </AppText>
                  </View>
                  <Icon name="chevron-forward" size={18} color={colors.textTertiary} />
                </View>
                {hint && (
                  <AppText variant="caption" color="textSecondary" style={styles.hint}>
                    {hint}
                  </AppText>
                )}
              </Card>
            );
          })()}
        </Section>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: screenPadding, paddingBottom: space.xxxl, gap: space.xl },
  empty: { alignItems: 'center', gap: space.sm, paddingTop: space.xxl },
  emptyIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.coralTint,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.xs,
  },
  cover: { width: '100%', height: 140, borderTopLeftRadius: radius.card, borderTopRightRadius: radius.card },
  body: { padding: space.md, gap: space.xxs + 2 },
  actions: { flexDirection: 'row', gap: space.xs, marginTop: space.sm },
  updates: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingHorizontal: space.md,
    minHeight: 64,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    borderBottomLeftRadius: radius.card,
    borderBottomRightRadius: radius.card,
  },
  updatesIcon: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.sageTint, alignItems: 'center', justifyContent: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  newCard: { borderColor: colors.primary, backgroundColor: colors.coralTint },
  newRow: { flexDirection: 'row', alignItems: 'center', gap: space.xs, marginBottom: space.sm },
  newDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary },
  hint: { marginTop: space.sm },
});
