import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Animated, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Photo } from '@/components/Photo';
import { Divider, IconRow } from '@/components/Section';
import { colors, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { getSitter, pet, priceFor, stayFor } from '@/data/mock';
import { datesInfo, defaultDates, homeArea } from '@/data/trip';

export default function BookingConfirmed() {
  const { booking } = useApp();
  const s = getSitter(booking?.sitterId);
  const care = booking?.careType ?? 'hosts';
  const dates = booking?.dates ?? defaultDates;
  const p = priceFor(s, care, dates);
  const stay = stayFor(care, s, dates, booking?.areaId ?? homeArea);
  const info = datesInfo(dates);
  const insets = useSafeAreaInsets();
  const pop = useState(() => new Animated.Value(0))[0];

  useEffect(() => {
    Animated.spring(pop, { toValue: 1, friction: 5, tension: 80, useNativeDriver: true }).start();
  }, [pop]);

  return (
    <ScrollView
      style={{ backgroundColor: colors.ivory }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + space.xxl, paddingBottom: insets.bottom + space.xl }]}>
      <View style={styles.hero}>
        <Animated.View style={[styles.check, { transform: [{ scale: pop }] }]}>
          <Icon name="checkmark" weight="bold" size={48} color={colors.white} />
        </Animated.View>
        <AppText variant="h1" align="center" accessibilityRole="header">
          {"You're all set"}
        </AppText>
        <AppText variant="body" color="textSecondary" align="center">
          {s.firstName} is looking forward to {care === 'comes' ? 'staying with' : 'hosting'} {pet.name} and already has his
          care plan and routine.
        </AppText>
      </View>

      <Card style={{ gap: space.md }}>
        <View style={styles.sitterRow}>
          <Photo uri={s.photo} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <AppText variant="h5">{s.name}</AppText>
            <AppText variant="bodySmall" color="textSecondary">
              Booking {booking?.reference ?? 'PC-48213'}
            </AppText>
          </View>
        </View>
        <Divider />
        <IconRow icon="calendar-outline" label={info.datesLabel} value={`${stay.length} · ${stay.schedule}`} />
        <IconRow icon="location-outline" label={stay.placeLabel} value={stay.address} />
        <IconRow icon="card-outline" label={`$${p.total} total`} value="Visa ending 4242" />
      </Card>

      <View style={{ gap: space.sm }}>
        <Button label="View booking" onPress={() => router.replace('/(tabs)/bookings')} />
        <Button
          label={`Message ${s.firstName}`}
          variant="secondary"
          icon="chatbubble-ellipses-outline"
          onPress={() => {
            router.replace('/(tabs)/messages');
            router.push({ pathname: '/chat/[id]', params: { id: s.id } });
          }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: screenPadding, gap: space.xl },
  hero: { alignItems: 'center', gap: space.sm },
  check: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.sm,
  },
  sitterRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  avatar: { width: 52, height: 52, borderRadius: 26 },
});
