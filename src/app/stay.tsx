import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Icon, IconName } from '@/components/Icon';
import { LiveStay } from '@/components/LiveStay';
import { Photo } from '@/components/Photo';
import { ScreenHeader } from '@/components/ScreenHeader';
import { colors, radius, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { CareTypeId, getSitter, pet, photos } from '@/data/mock';
import { dayLabel } from '@/data/trip';

type Update = { time: string; icon: IconName; title: string; text: string; photo?: string };

/**
 * What a day of the stay looks like for Erin: the sitter posts after every walk, meal and bedtime.
 * The stay is in the future, so this is shown as a preview built from Milo's routine.
 */
function updatesFor(care: CareTypeId, first: string, day: number, start: number, end: number): Update[] {
  const name = pet.name;
  if (care === 'day') {
    return [
      { time: '8:00 am', icon: 'home-outline', title: 'Drop-off', text: `${name} came in calmly and found his blanket.` },
      { time: '12:00 pm', icon: 'walk-outline', title: 'Midday walk · 30 min', text: 'A slow, quiet loop. No other dogs on the way.' },
      { time: '3:00 pm', icon: 'camera-outline', title: 'Photo update', text: 'Napping in the sun after his walk.', photo: photos.milo },
      { time: '6:00 pm', icon: 'checkmark-circle-outline', title: 'Ready for pick-up', text: `${name} had a calm day. See you soon!` },
    ];
  }
  const arrive: Update =
    care === 'comes'
      ? { time: '5:00 pm', icon: 'key-outline', title: `${first} arrived`, text: `${name} watched from the hallway for a bit, then came over for a treat.` }
      : { time: '5:00 pm', icon: 'home-outline', title: `${name} arrived`, text: 'Sniffed every corner, then settled by the back door with his blanket.' };
  const evening: Update[] = [
    { time: '5:30 pm', icon: 'restaurant-outline', title: 'Dinner', text: 'Ate everything. Right on schedule.' },
    { time: '6:00 pm', icon: 'walk-outline', title: 'Evening walk · 35 min', text: 'Quiet streets, slow pace. He stopped to sniff every tree.' },
    { time: '9:30 pm', icon: 'moon-outline', title: 'Bedtime', text: 'Settled in his crate with his blanket. Lights out.', photo: photos.milo },
  ];
  const morning: Update[] = [
    { time: '7:00 am', icon: 'walk-outline', title: 'Morning walk · 30 min', text: 'Slept through the night. Happy tail on the walk.' },
    { time: '12:30 pm', icon: 'camera-outline', title: 'Photo update', text: 'A little play in the park. He’s much more at ease today.', photo: photos.daytime },
  ];
  const goodbye: Update =
    care === 'comes'
      ? { time: '4:00 pm', icon: 'checkmark-circle-outline', title: `${first} is heading out`, text: `${name} is fed, walked and resting. Welcome home!` }
      : { time: '4:00 pm', icon: 'checkmark-circle-outline', title: 'Ready for pick-up', text: 'His blanket and treats are packed by the door.' };
  if (day === start) return [arrive, ...evening];
  if (day === end) return [morning[0], goodbye];
  return [...morning, ...evening];
}

export default function StayUpdates() {
  const { booking } = useApp();
  const [day, setDay] = useState(booking?.dates.start ?? 11);
  if (!booking) return null;
  if (booking.stay) return <LiveStay sitterId={booking.sitterId} stay={booking.stay} />;
  const s = getSitter(booking.sitterId);
  const { start, end } = booking.dates;
  const days = Array.from({ length: end - start + 1 }, (_, i) => start + i);
  const updates = updatesFor(booking.careType, s.firstName, day, start, end);

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title="Stay updates" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.intro}>
          <Photo uri={s.photo} style={styles.avatar} label={s.name} />
          <View style={{ flex: 1, gap: 4 }}>
            <Badge label="Preview" tone="neutral" icon="time-outline" />
            <AppText variant="bodySmall" color="textSecondary">
              During the stay, {s.firstName} posts here after every walk, meal and bedtime, following {pet.name}&apos;s routine. You&apos;ll get a notification for each one.
            </AppText>
          </View>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.days} contentContainerStyle={styles.daysContent}>
          {days.map((d, i) => (
            <Chip key={d} label={`Day ${i + 1} · ${dayLabel(d)}`} selected={d === day} onPress={() => setDay(d)} />
          ))}
        </ScrollView>

        <View>
          {updates.map((u, i) => (
            <View key={u.time + u.title} style={styles.item}>
              {/* Timeline rail */}
              <View style={styles.rail}>
                <View style={styles.dot}>
                  <Icon name={u.icon} size={16} color={colors.sage} />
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
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
      <BottomBar>
        <Button
          label={`Message ${s.firstName}`}
          variant="secondary"
          icon="chatbubble-ellipses-outline"
          onPress={() => router.push({ pathname: '/chat/[id]', params: { id: s.id } })}
        />
      </BottomBar>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: space.lg, paddingBottom: space.xxxl },
  intro: { flexDirection: 'row', gap: space.sm, alignItems: 'flex-start' },
  avatar: { width: 48, height: 48, borderRadius: 24 },
  days: { flexGrow: 0, marginHorizontal: -screenPadding },
  daysContent: { gap: space.xs, paddingHorizontal: screenPadding },
  item: { flexDirection: 'row', gap: space.sm },
  rail: { alignItems: 'center', width: 36 },
  dot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.sageTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  line: { flex: 1, width: 2, backgroundColor: colors.border, marginVertical: 4 },
  entry: { flex: 1, gap: 2, paddingBottom: space.lg },
  photo: { width: '100%', height: 160, borderRadius: radius.card, marginTop: space.xs },
});
