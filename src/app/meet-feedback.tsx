import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ComponentProps, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Photo } from '@/components/Photo';
import { ScreenHeader } from '@/components/ScreenHeader';
import { colors, radius, screenPadding, space } from '@/constants/theme';
import { MeetFeeling, slotFor, useApp } from '@/context/AppContext';
import { getSitter, pet } from '@/data/mock';

type IconName = ComponentProps<typeof Ionicons>['name'];

const options: { id: MeetFeeling; icon: IconName; label: string; caption: string }[] = [
  { id: 'goodFit', icon: 'happy-outline', label: 'Good fit', caption: 'You’re happy to book this sitter' },
  { id: 'notFit', icon: 'sad-outline', label: 'Not a fit', caption: 'Stayed stressed or kept hiding' },
];

const outcome: Record<MeetFeeling, { icon: IconName; color: string; bg: string; title: string; text: (first: string) => string }> = {
  goodFit: {
    icon: 'heart',
    color: colors.success,
    bg: colors.successTint,
    title: 'Great match',
    text: (first) => `Glad the visit went well. You’re ready to book ${first} for ${pet.name}’s stay.`,
  },
  notFit: {
    icon: 'leaf-outline',
    color: colors.sage,
    bg: colors.sageTint,
    title: 'Thanks for telling us',
    text: () => `Finding the right person for ${pet.name} matters most. Meet-and-greets are always free.`,
  },
};

/** "How did it go?" — Erin's feedback after the meet-and-greet, then the next step. */
export default function MeetFeedback() {
  const { meet, completeMeet, booking } = useApp();
  const s = getSitter(meet?.sitterId);
  const slot = slotFor(meet?.slotId);
  const [feeling, setFeeling] = useState<MeetFeeling | null>(meet?.feeling ?? null);
  const [submitted, setSubmitted] = useState(meet?.status === 'completed');

  const save = () => {
    if (!feeling) return;
    completeMeet(feeling);
    setSubmitted(true);
  };

  const r = feeling ? outcome[feeling] : null;

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title="How did it go?" />
      <ScrollView contentContainerStyle={styles.content}>
        {/* Milo + sitter */}
        <View style={styles.hero}>
          <View style={styles.pair}>
            <Photo uri={pet.photo} style={styles.face} label={pet.name} />
            <View style={styles.heart}>
              <Ionicons name="paw" size={16} color={colors.brandCoral} />
            </View>
            <Photo uri={s.photo} style={[styles.face, { marginLeft: -16 }]} label={s.name} />
          </View>
          <AppText variant="caption" color="textSecondary" align="center">
            Visit with {s.firstName} · {slot.day}, {slot.time}
          </AppText>
        </View>

        {!submitted || !r ? (
          <>
            <AppText variant="h3" align="center" accessibilityRole="header">
              Was {s.firstName} a good fit for {pet.name}?
            </AppText>

            <View style={{ gap: space.xs }} accessibilityRole="radiogroup">
              {options.map((o) => {
                const selected = feeling === o.id;
                return (
                  <Pressable
                    key={o.id}
                    onPress={() => setFeeling(o.id)}
                    accessibilityRole="radio"
                    accessibilityState={{ selected }}
                    accessibilityLabel={`${o.label}. ${o.caption}`}
                    style={[styles.option, selected && styles.optionSelected]}>
                    <View style={[styles.optionIcon, selected && { backgroundColor: colors.surface }]}>
                      <Ionicons name={o.icon} size={24} color={colors.brandCoral} />
                    </View>
                    <View style={{ flex: 1 }}>
                      <AppText variant="h5">{o.label}</AppText>
                      <AppText variant="bodySmall" color="textSecondary">
                        {o.caption}
                      </AppText>
                    </View>
                    <Ionicons
                      name={selected ? 'radio-button-on' : 'radio-button-off'}
                      size={22}
                      color={selected ? colors.primary : colors.textTertiary}
                    />
                  </Pressable>
                );
              })}
            </View>

          </>
        ) : (
          <View style={[styles.result, { backgroundColor: r.bg }]} accessibilityLiveRegion="polite">
            <View style={styles.resultIcon}>
              <Ionicons name={r.icon} size={32} color={r.color} />
            </View>
            <AppText variant="h3" align="center">
              {r.title}
            </AppText>
            <AppText variant="body" color="textSecondary" align="center">
              {r.text(s.firstName)}
            </AppText>
            <Pressable onPress={() => setSubmitted(false)} accessibilityRole="button" hitSlop={12} style={styles.change}>
              <AppText variant="label" color="primary">
                Change answer
              </AppText>
            </Pressable>
          </View>
        )}
      </ScrollView>

      <BottomBar>
        {!submitted ? (
          <Button label="Save" onPress={save} disabled={!feeling} />
        ) : feeling === 'notFit' ? (
          <Button label="Meet another sitter" onPress={() => router.navigate('/results')} />
        ) : booking ? (
          <Button label="View booking" variant="secondary" onPress={() => router.navigate('/(tabs)/bookings')} />
        ) : (
          <Button label="Continue to booking" icon="arrow-forward" onPress={() => router.push('/review')} />
        )}
      </BottomBar>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: space.xl, paddingBottom: space.xxxl },
  hero: { alignItems: 'center', gap: space.xs },
  pair: { flexDirection: 'row', alignItems: 'center' },
  face: { width: 88, height: 88, borderRadius: 44, borderWidth: 3, borderColor: colors.surface },
  heart: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginLeft: -16,
    zIndex: 1,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    minHeight: 72,
    padding: space.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  optionSelected: { backgroundColor: colors.coralTint, borderColor: colors.primary },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.coralTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  result: { alignItems: 'center', gap: space.sm, padding: space.xl, borderRadius: radius.card },
  resultIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  change: { minHeight: 44, justifyContent: 'center' },
});
