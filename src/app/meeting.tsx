import { router } from 'expo-router';
import { useEffect } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Icon, IconName } from '@/components/Icon';
import { Photo } from '@/components/Photo';
import { ScreenHeader } from '@/components/ScreenHeader';
import { IconRow, Section } from '@/components/Section';
import { closeFlowTo } from '@/utils/navigation';
import { colors, screenPadding, space } from '@/constants/theme';
import { MeetFeeling, MeetStatus, slotFor, useApp } from '@/context/AppContext';
import { getSitter, pet } from '@/data/mock';

/** Reminders to read before the visit (not a to-do list, nothing to tick off). */
const prepTips: { icon: IconName; text: string }[] = [
  { icon: 'heart-outline', text: "Bring Milo's favourite treats" },
  { icon: 'bed-outline', text: 'Bring his blanket so the home smells familiar' },
  { icon: 'paw-outline', text: 'Let Milo approach on his own terms' },
  { icon: 'walk-outline', text: 'Ask about the evening walk route' },
];

const steps: { key: MeetStatus; label: string }[] = [
  { key: 'requested', label: 'Requested' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'completed', label: 'Met' },
];

export default function MeetingDetails() {
  const { meet, confirmMeet, booking, meetUpdate, clearMeetUpdate } = useApp();

  // Erin is already looking at it, so the sitter's reply isn't "new" for the Bookings badge.
  useEffect(() => {
    if (meetUpdate) clearMeetUpdate();
  }, [meetUpdate, clearMeetUpdate]);

  if (!meet) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.ivory }}>
        <ScreenHeader title="Meet-and-greet" />
        <View style={styles.emptyState}>
          <AppText variant="h4">No meet-and-greet yet</AppText>
          <Button label="Find a sitter" onPress={() => router.replace('/search')} />
        </View>
      </View>
    );
  }

  const s = getSitter(meet.sitterId);
  const slot = slotFor(meet.slotId);
  const stepIndex = steps.findIndex((x) => x.key === meet.status);

  const statusBadge =
    meet.status === 'requested' ? (
      <Badge label={`Waiting for ${s.firstName}`} tone="warning" icon="time-outline" />
    ) : meet.status === 'confirmed' ? (
      <Badge label="Confirmed" tone="success" icon="checkmark-circle-outline" />
    ) : (
      <Badge label="Completed" tone="sage" icon="checkmark-done-outline" />
    );

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title="Meet-and-greet" />
      <ScrollView contentContainerStyle={styles.content}>
        <Card style={{ gap: space.md }}>
          <View style={styles.sitterRow}>
            <Photo uri={s.photo} style={styles.avatar} />
            <View style={{ flex: 1, gap: 4 }}>
              <AppText variant="h4">{s.name}</AppText>
              {statusBadge}
            </View>
          </View>

          {/* Progress steps */}
          <View style={styles.steps} accessibilityLabel={`Status: ${steps[stepIndex].label}`}>
            {steps.map((st, i) => {
              const done = i <= stepIndex;
              return (
                <View key={st.key} style={styles.step}>
                  <View style={[styles.dot, done && styles.dotDone]}>
                    {done && <Icon name="checkmark" weight="bold" size={14} color={colors.white} />}
                  </View>
                  <AppText variant="caption" color={done ? 'text' : 'textTertiary'}>
                    {st.label}
                  </AppText>
                  {i < steps.length - 1 && <View style={[styles.line, i < stepIndex && styles.lineDone]} />}
                </View>
              );
            })}
          </View>

          {meet.status === 'requested' && (
            <View style={{ gap: space.xs }}>
              <AppText variant="bodySmall" color="textSecondary">
                Request sent. {s.firstName} {s.responseTime.replace('Usually', 'usually')}.
              </AppText>
              <Button label={`Simulate ${s.firstName} confirming`} variant="ghost" size="small" onPress={confirmMeet} />
            </View>
          )}
        </Card>

        <Section title="Details">
          <Card style={{ gap: space.md }}>
            <IconRow icon="calendar-outline" label={slot.day} value={`${slot.time} · 30 minutes`} />
            <IconRow
              icon="location-outline"
              label={`${s.firstName}'s home`}
              value={meet.status === 'requested' ? s.neighbourhood : `${s.street}, ${s.neighbourhood}`}
            />
            <IconRow icon="paw-outline" label={`${pet.name} and Erin`} value="Free · no commitment to book" />
          </Card>
        </Section>

        {meet.status === 'confirmed' && (
          <Section title="Before you go" caption="Small things that help an anxious dog feel safe.">
            <Card padded={false}>
              {prepTips.map((tip, i) => (
                <View key={tip.text} style={[styles.tipRow, i > 0 && styles.tipBorder]}>
                  <Icon name={tip.icon} size={20} color={colors.sage} />
                  <AppText variant="bodySmall" style={{ flex: 1 }}>
                    {tip.text}
                  </AppText>
                </View>
              ))}
            </Card>
          </Section>
        )}

        {meet.status === 'completed' && meet.feeling && <VisitResult feeling={meet.feeling} sitterFirst={s.firstName} booked={booking?.sitterId === s.id} />}
      </ScrollView>

      {meet.status === 'confirmed' && (
        <BottomBar>
          <Button label="Tell us how it went" icon="chatbubble-ellipses-outline" onPress={() => router.push('/meet-feedback')} />
          <AppText variant="caption" color="textSecondary" align="center" style={{ marginTop: space.xs }}>
            After your visit on {slot.day}
          </AppText>
        </BottomBar>
      )}

      {meet.status === 'completed' && !booking && meet.feeling && (
        <BottomBar>
          {meet.feeling === 'notFit' ? (
            <Button label="Meet another sitter" onPress={() => closeFlowTo('/results')} />
          ) : (
            <Button label="Continue to booking" onPress={() => router.push('/review')} />
          )}
        </BottomBar>
      )}
    </View>
  );
}

const results: Record<MeetFeeling, { icon: IconName; color: string; title: string; text: (first: string, booked: boolean) => string }> = {
  goodFit: {
    icon: 'heart-circle',
    color: colors.success,
    title: 'Care fit agreed',
    text: (first, booked) => `You agreed ${first} is a good fit for ${pet.name}. ${booked ? 'His stay is booked.' : "You're ready to book."}`,
  },
  notFit: {
    icon: 'close-circle',
    color: colors.textSecondary,
    title: 'Not the right fit',
    text: () => 'Finding the right person matters. Meet-and-greets are always free.',
  },
};

function VisitResult({ feeling, sitterFirst, booked }: { feeling: MeetFeeling; sitterFirst: string; booked: boolean }) {
  const r = results[feeling];
  return (
    <Card style={[styles.fit, { borderColor: r.color }]}>
      <Icon name={r.icon} size={32} color={r.color} />
      <View style={{ flex: 1, gap: space.xxs }}>
        <AppText variant="h5">{r.title}</AppText>
        <AppText variant="bodySmall" color="textSecondary">
          {r.text(sitterFirst, booked)}
        </AppText>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: space.xl, paddingBottom: space.xxxl },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: space.md },
  sitterRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  steps: { flexDirection: 'row' },
  step: { flex: 1, alignItems: 'center', gap: 4 },
  dot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  dotDone: { backgroundColor: colors.success, borderColor: colors.success },
  line: { position: 'absolute', top: 11, left: '50%', right: '-50%', height: 2, backgroundColor: colors.border },
  lineDone: { backgroundColor: colors.success },
  tipRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, padding: space.md, minHeight: 52 },
  tipBorder: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  fit: { flexDirection: 'row', alignItems: 'flex-start', gap: space.sm },
});
