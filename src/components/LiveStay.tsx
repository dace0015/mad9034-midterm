import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { useEffect, useState } from 'react';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { Photo } from '@/components/Photo';
import { ScreenHeader } from '@/components/ScreenHeader';
import { IconRow, Section } from '@/components/Section';
import { colors, radius, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { getSitter, pet } from '@/data/mock';
import { careChangeItems, dinnerQuestion, latestUpdate, liveUpdates, routineToday, Stay } from '@/data/stay';

/** Home: Milo's stay at a glance, so Erin can check in with one look. */
export function LiveStayCard({ sitterId, stay }: { sitterId: string; stay: Stay }) {
  const s = getSitter(sitterId);
  const last = latestUpdate(stay);
  return (
    <Card
      padded={false}
      onPress={() => router.push('/stay')}
      accessibilityLabel={`Happening now. ${pet.name} is with ${s.firstName}. Latest update, ${last.time}: ${last.title}${stay.seen ? '' : '. New'}`}>
      <View style={styles.cardRow}>
        <Photo uri={last.photo ?? pet.photo} style={styles.cardPhoto} />
        <View style={{ flex: 1, gap: 4 }}>
          <Badge label="Happening now" tone="success" icon="paw-outline" />
          <AppText variant="h5">
            {pet.name} is with {s.firstName}
          </AppText>
          <View style={styles.cardLatest}>
            {!stay.seen && <View style={styles.newDot} />}
            <AppText variant="bodySmall" color={stay.seen ? 'textSecondary' : 'text'} numberOfLines={1} style={{ flex: 1 }}>
              {stay.seen ? 'Last update' : 'New update'} · {last.time}
            </AppText>
          </View>
        </View>
        <Icon name="chevron-forward" size={18} color={colors.textTertiary} />
      </View>
    </Card>
  );
}

/** What Erin and the sitter agreed to change for this stay. */
export function CareChangeCard() {
  return (
    <Section title="Changed for this stay" caption="Dinner, approved by you today">
      <Card style={{ gap: space.sm }}>
        {careChangeItems.map((c) => (
          <IconRow key={c} icon="checkmark" label={c} />
        ))}
      </Card>
    </Section>
  );
}

/** Stay updates while the stay is happening: routine check first, then the newest posts. */
export function LiveStay({ sitterId, stay }: { sitterId: string; stay: Stay }) {
  const s = getSitter(sitterId);
  const { markStaySeen } = useApp();
  const [day, setDay] = useState<1 | 2>(2);
  const updates = liveUpdates(stay, day);
  const settled = stay.phase === 'settled';

  useEffect(() => {
    if (!stay.seen) markStaySeen();
  }, [stay.seen, markStaySeen]);

  const openChat = (draft?: string) => router.push({ pathname: '/chat/[id]', params: draft ? { id: s.id, draft } : { id: s.id } });

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title="Stay updates" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <Photo uri={s.photo} style={styles.avatar} label={s.name} />
          <View style={{ flex: 1, gap: 4 }}>
            <Badge label="Happening now" tone="success" icon="paw-outline" />
            <AppText variant="h5">
              {pet.name} is with {s.firstName}
            </AppText>
            <AppText variant="bodySmall" color="textSecondary">
              Day 2 of 3 · Pick-up tomorrow at 4 pm
            </AppText>
          </View>
        </View>

        {settled && (
          <View style={styles.settled} accessibilityRole="summary">
            <Icon name="checkmark-circle" size={24} color={colors.success} />
            <View style={{ flex: 1 }}>
              <AppText variant="h6">{pet.name} is settled for the night</AppText>
              <AppText variant="bodySmall">You&apos;re all caught up. Enjoy your evening.</AppText>
            </View>
          </View>
        )}

        <Section title={`${pet.name}'s routine today`}>
          <Card padded={false}>
            {routineToday(stay).map((r, i) => {
              const tone = r.status === 'check' ? colors.warning : r.status === 'done' ? colors.success : colors.textSecondary;
              return (
                <View key={r.label} accessible accessibilityLabel={`${r.label}, planned ${r.plan}. ${r.actual}`} style={[styles.routine, i > 0 && styles.routineBorder]}>
                  <Icon name={r.icon} size={20} color={colors.textSecondary} />
                  <View style={{ flex: 1 }}>
                    <AppText variant="label">{r.label}</AppText>
                    <AppText variant="caption" color="textSecondary">
                      {r.plan}
                    </AppText>
                  </View>
                  <AppText variant="label" style={{ color: tone }}>
                    {r.actual}
                  </AppText>
                  <Icon
                    name={r.status === 'check' ? 'alert-circle-outline' : r.status === 'done' ? 'checkmark-circle' : 'time-outline'}
                    size={20}
                    color={tone}
                  />
                </View>
              );
            })}
          </Card>
        </Section>

        {stay.careChange === 'approved' && <CareChangeCard />}

        <Section title={`Updates from ${s.firstName}`}>
          <View style={styles.days}>
            <Chip label="Today" selected={day === 2} onPress={() => setDay(2)} />
            <Chip label="Friday" selected={day === 1} onPress={() => setDay(1)} />
          </View>
          <View style={{ marginTop: space.xs }}>
            {updates.map((u, i) => (
              <View key={u.time + u.title} style={styles.item}>
                <View style={styles.rail}>
                  <View style={[styles.dot, u.concern && { backgroundColor: colors.warningTint }]}>
                    <Icon name={u.icon} size={16} color={u.concern ? colors.warning : colors.sage} />
                  </View>
                  {i < updates.length - 1 && <View style={styles.line} />}
                </View>
                <View style={styles.entry}>
                  <AppText variant="caption" color="textSecondary">
                    {u.time}
                  </AppText>
                  <AppText variant="h6">{u.title}</AppText>
                  <AppText variant="bodySmall">{u.text}</AppText>
                  {u.photo && <Photo uri={u.photo} style={styles.photo} label={`Photo of ${pet.name}`} />}
                  {u.concern && stay.careChange === 'none' && (
                    <Button
                      label={`Ask ${s.firstName} about this`}
                      size="small"
                      variant="outline"
                      icon="chatbubble-ellipses-outline"
                      onPress={() => openChat(dinnerQuestion)}
                      style={styles.ask}
                    />
                  )}
                </View>
              </View>
            ))}
          </View>
        </Section>
      </ScrollView>
      <BottomBar>
        <Button label={`Message ${s.firstName}`} variant="secondary" icon="chatbubble-ellipses-outline" onPress={() => openChat()} />
      </BottomBar>
    </View>
  );
}

const styles = StyleSheet.create({
  cardRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.sm, paddingRight: space.md },
  cardPhoto: { width: 84, height: 84, borderRadius: radius.input },
  cardLatest: { flexDirection: 'row', alignItems: 'center', gap: space.xxs + 2 },
  newDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.primary },
  content: { padding: screenPadding, gap: space.xl, paddingBottom: space.xxxl },
  intro: { flexDirection: 'row', gap: space.sm, alignItems: 'center' },
  avatar: { width: 64, height: 64, borderRadius: 32 },
  settled: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.successTint,
  },
  routine: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingHorizontal: space.md, minHeight: 56 },
  routineBorder: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  days: { flexDirection: 'row', gap: space.xs },
  item: { flexDirection: 'row', gap: space.sm },
  rail: { alignItems: 'center', width: 36 },
  dot: { width: 36, height: 36, borderRadius: 18, backgroundColor: colors.sageTint, alignItems: 'center', justifyContent: 'center' },
  line: { flex: 1, width: 2, backgroundColor: colors.border, marginVertical: 4 },
  entry: { flex: 1, gap: 2, paddingBottom: space.lg },
  photo: { width: '100%', height: 180, borderRadius: radius.card, marginTop: space.xs },
  ask: { alignSelf: 'flex-start', marginTop: space.xs },
});
