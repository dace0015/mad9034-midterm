import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Photo } from '@/components/Photo';
import { ScreenHeader } from '@/components/ScreenHeader';
import { IconRow, Section } from '@/components/Section';
import { colors, radius, screenPadding, space } from '@/constants/theme';
import { MeetStatus, slotFor, useApp } from '@/context/AppContext';
import { getSitter, pet } from '@/data/mock';

const checklistItems = [
  "Bring Milo's favourite treats",
  'Bring his blanket so the home smells familiar',
  'Let Milo approach on his own terms',
  'Ask about the evening walk route',
];

const steps: { key: MeetStatus; label: string }[] = [
  { key: 'requested', label: 'Requested' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'completed', label: 'Met' },
];

export default function MeetingDetails() {
  const { meet, confirmMeet, completeMeet, booking, careType } = useApp();
  const [checked, setChecked] = useState<string[]>([]);
  const [notComfortable, setNotComfortable] = useState(false);

  // Simulate the sitter accepting the request after a short delay.
  useEffect(() => {
    if (meet?.status !== 'requested') return;
    const t = setTimeout(confirmMeet, 3000);
    return () => clearTimeout(t);
  }, [meet?.status, confirmMeet]);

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
  const toggle = (item: string) => setChecked((c) => (c.includes(item) ? c.filter((x) => x !== item) : [...c, item]));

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
      <ScreenHeader title="Meet-and-greet" onBack={() => router.navigate('/(tabs)/bookings')} />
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
                    {done && <Ionicons name="checkmark" size={14} color={colors.white} />}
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
                Request sent. {s.firstName} usually replies within an hour.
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
              value={meet.status === 'requested' ? s.neighbourhood : `48 Sunnyside Ave, ${s.neighbourhood}`}
            />
            <IconRow icon="paw-outline" label={`${pet.name} and Erin`} value="Free · no commitment to book" />
          </Card>
        </Section>

        {meet.status !== 'requested' && (
          <Section title="Prep checklist" caption="Small things that help an anxious dog feel safe.">
            <Card padded={false}>
              {checklistItems.map((item, i) => {
                const on = checked.includes(item);
                return (
                  <Pressable
                    key={item}
                    onPress={() => toggle(item)}
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: on }}
                    style={[styles.checkRow, i > 0 && styles.checkBorder]}>
                    <Ionicons name={on ? 'checkbox' : 'square-outline'} size={22} color={on ? colors.sage : colors.textTertiary} />
                    <AppText variant="bodySmall" style={{ flex: 1 }}>
                      {item}
                    </AppText>
                  </Pressable>
                );
              })}
            </Card>
          </Section>
        )}

        {meet.status === 'confirmed' && (
          <Section title="How did it go?" caption={`After meeting ${s.firstName}, how did ${pet.name} feel?`}>
            <View style={{ gap: space.xs }}>
              <Choice icon="happy-outline" label={`${pet.name} felt comfortable`} onPress={() => completeMeet(true)} />
              <Choice icon="sad-outline" label="Not quite — keep looking" onPress={() => setNotComfortable(true)} />
            </View>
            {notComfortable && (
              <Card style={{ gap: space.sm, backgroundColor: colors.sageTint }}>
                <AppText variant="bodySmall">
                  {"That's okay — finding the right fit matters. You can meet another sitter at no cost."}
                </AppText>
                <Button label="Back to sitters" variant="secondary" size="small" onPress={() => router.navigate('/results')} />
              </Card>
            )}
          </Section>
        )}

        {meet.status === 'completed' && meet.comfortable && (
          <Card style={styles.fit}>
            <Ionicons name="heart-circle" size={32} color={colors.success} />
            <View style={{ flex: 1 }}>
              <AppText variant="h5">Care fit agreed</AppText>
              <AppText variant="bodySmall" color="textSecondary">
                {pet.name} felt comfortable with {s.firstName}. {"You're ready to book."}
              </AppText>
            </View>
          </Card>
        )}
      </ScrollView>

      {meet.status === 'completed' && meet.comfortable && !booking && (
        <BottomBar>
          <Button label={careType === 'day' ? 'Book daytime care' : 'Book this stay'} onPress={() => router.push('/review')} />
        </BottomBar>
      )}
    </View>
  );
}

function Choice({ icon, label, onPress }: { icon: React.ComponentProps<typeof Ionicons>['name']; label: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.choice, pressed && { backgroundColor: colors.coralTint, borderColor: colors.primary }]}>
      <Ionicons name={icon} size={24} color={colors.brandCoral} />
      <AppText variant="label" style={{ flex: 1 }}>
        {label}
      </AppText>
      <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
    </Pressable>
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
  checkRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm, padding: space.md, minHeight: 52 },
  checkBorder: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    minHeight: 56,
    paddingHorizontal: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
  },
  fit: { flexDirection: 'row', alignItems: 'center', gap: space.sm, borderColor: colors.success },
});
