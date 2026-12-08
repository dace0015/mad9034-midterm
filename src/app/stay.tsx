import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Icon } from '@/components/Icon';
import { LiveStay } from '@/components/LiveStay';
import { ScreenHeader } from '@/components/ScreenHeader';
import { colors, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { getSitter, pet } from '@/data/mock';
import { dayLabel } from '@/data/trip';

/** Stay updates. During the stay (Scenario 3) it shows the sitter's posts; before it, only when they start. */
export default function StayUpdates() {
  const { booking } = useApp();
  if (!booking) return null;
  if (booking.stay) return <LiveStay sitterId={booking.sitterId} stay={booking.stay} dates={booking.dates} />;
  const s = getSitter(booking.sitterId);

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title="Stay updates" />
      <View style={styles.empty}>
        <View style={styles.icon}>
          <Icon name="camera-outline" size={36} color={colors.sage} />
        </View>
        <AppText variant="h3" align="center" accessibilityRole="header">
          Updates start {dayLabel(booking.dates.start)}
        </AppText>
        <AppText variant="body" color="textSecondary" align="center">
          Once {pet.name}&apos;s stay begins, {s.firstName} will post here after every walk, meal and bedtime. You&apos;ll get a notification for each one.
        </AppText>
      </View>
      <BottomBar>
        <Button
          label={`Message ${s.firstName}`}
          icon="chatbubble-ellipses-outline"
          onPress={() => router.push({ pathname: '/chat/[id]', params: { id: s.id } })}
        />
      </BottomBar>
    </View>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.sm, paddingHorizontal: screenPadding + space.sm },
  icon: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.sageTint,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.xs,
  },
});
