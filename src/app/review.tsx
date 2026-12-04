import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Photo } from '@/components/Photo';
import { PriceBreakdown } from '@/components/PriceBreakdown';
import { ScreenHeader } from '@/components/ScreenHeader';
import { IconRow, Section } from '@/components/Section';
import { colors, radius, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { getSitter, pet, priceFor, stayFor, trip } from '@/data/mock';

export default function ReviewAndPay() {
  const { meet, needs, confirmBooking, careType } = useApp();
  const s = getSitter(meet?.sitterId);
  const p = priceFor(s, careType);
  const stay = stayFor(careType, s);

  const confirm = () => {
    confirmBooking(s.id);
    router.dismissAll();
    router.replace('/confirmed');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title="Review and pay" />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={styles.sitterRow}>
          <Photo uri={s.photo} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <AppText variant="h5">
              {stay.title} with {s.firstName}
            </AppText>
            <AppText variant="bodySmall" color="textSecondary">
              {s.neighbourhood} · ★ {s.rating.toFixed(1)}
            </AppText>
          </View>
        </Card>

        <Section title="Your stay">
          <Card style={{ gap: space.md }}>
            {meet?.status === 'completed' && meet.feeling !== 'notFit' && (
              <IconRow
                icon="checkmark-circle-outline"
                label="Meet-and-greet done"
                value={meet.feeling === 'comfortable' ? `${pet.name} felt comfortable with ${s.firstName}` : `${pet.name} was a bit unsure · ${s.firstName} will go slowly`}
              />
            )}
            <IconRow icon="calendar-outline" label={trip.datesLabel} value={`${stay.length} · ${stay.schedule}`} />
            <IconRow icon="home-outline" label={stay.typeLabel} value={stay.where} />
          </Card>
        </Section>

        <Section title={`${pet.name}'s care plan`} caption={`${s.firstName} will see this before the stay.`}>
          <Card style={{ gap: space.sm }}>
            {pet.routine.map((r) => (
              <IconRow key={r.label} icon={r.icon} label={r.label} value={r.value} />
            ))}
            <View style={styles.needs}>
              {needs.map((n) => (
                <View key={n} style={styles.need}>
                  <AppText variant="caption" color="coralTintText">
                    {n}
                  </AppText>
                </View>
              ))}
              {meet?.notes.map((n) => (
                <View key={n} style={[styles.need, { backgroundColor: colors.sageTint }]}>
                  <AppText variant="caption" color="sage">
                    Visit: {n}
                  </AppText>
                </View>
              ))}
            </View>
            <IconRow icon="camera-outline" label="Updates" value="Photo updates every morning and evening" />
          </Card>
        </Section>

        <Section title="Price details">
          <Card>
            <PriceBreakdown sitter={s} care={careType} />
          </Card>
        </Section>

        <Section title="Payment">
          <Card style={styles.payRow}>
            <View style={styles.cardIcon}>
              <Ionicons name="card-outline" size={20} color={colors.text} />
            </View>
            <View style={{ flex: 1 }}>
              <AppText variant="label">Visa ending 4242</AppText>
              <AppText variant="caption" color="textSecondary">
                Charged after the stay begins
              </AppText>
            </View>
            <AppText variant="label" color="primary">
              Change
            </AppText>
          </Card>
        </Section>

        <View style={styles.policy}>
          <Ionicons name="shield-checkmark-outline" size={20} color={colors.sage} />
          <AppText variant="bodySmall" color="textSecondary" style={{ flex: 1 }}>
            Free cancellation until Wed, Dec 9. After that, 50% of the {stay.unit === "day" ? "daily" : "nightly"} rate is refunded. Every stay includes
            PawConnect care protection.
          </AppText>
        </View>
      </ScrollView>
      <BottomBar>
        <Button label={`Confirm booking · $${p.total}`} onPress={confirm} />
      </BottomBar>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: space.xl, paddingBottom: space.xxxl },
  sitterRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  avatar: { width: 56, height: 56, borderRadius: radius.input },
  needs: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: space.xxs },
  need: { backgroundColor: colors.coralTint, borderRadius: radius.pill, paddingHorizontal: 10, paddingVertical: 4 },
  payRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.small,
    backgroundColor: colors.ivory,
    alignItems: 'center',
    justifyContent: 'center',
  },
  policy: { flexDirection: 'row', gap: space.xs, padding: space.md, backgroundColor: colors.sageTint, borderRadius: radius.card },
});
