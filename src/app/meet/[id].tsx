import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Photo } from '@/components/Photo';
import { ScreenHeader } from '@/components/ScreenHeader';
import { IconRow, Section } from '@/components/Section';
import { colors, radius, screenPadding, space, type } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { defaultMeetMessage, getSitter, meetSlots } from '@/data/mock';

export default function MeetRequest() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const s = getSitter(id);
  const { requestMeet, careType, dates } = useApp();
  const [slot, setSlot] = useState<string | null>(null);
  const [message, setMessage] = useState(defaultMeetMessage(s.firstName, careType, dates));

  const send = () => {
    if (!slot) return;
    requestMeet(s.id, slot, message);
    // Back to the tabs and onto Bookings, where the request now waits for a reply.
    router.dismissAll();
    router.navigate('/(tabs)/bookings');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.ivory }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenHeader title="Meet-and-greet" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Card style={styles.sitterRow}>
          <Photo uri={s.photo} style={styles.avatar} />
          <View style={{ flex: 1 }}>
            <AppText variant="h5">Meet {s.firstName} before you book</AppText>
            <AppText variant="bodySmall" color="textSecondary">
              A free 30-minute visit so Milo can get comfortable.
            </AppText>
          </View>
        </Card>

        <Section title="Pick a time" caption="All times are 30 minutes.">
          <View style={{ gap: space.xs }} accessibilityRole="radiogroup">
            {meetSlots.map((m) => {
              const selected = slot === m.id;
              return (
                <Pressable
                  key={m.id}
                  onPress={() => setSlot(m.id)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  accessibilityLabel={`${m.day} at ${m.time}`}
                  style={[styles.slot, selected && styles.slotSelected]}>
                  <Ionicons
                    name={selected ? 'radio-button-on' : 'radio-button-off'}
                    size={22}
                    color={selected ? colors.primary : colors.textTertiary}
                  />
                  <AppText variant="label" style={{ flex: 1 }}>
                    {m.day}
                  </AppText>
                  <AppText variant="bodySmall" color="textSecondary">
                    {m.time}
                  </AppText>
                </Pressable>
              );
            })}
          </View>
        </Section>

        <Section title="Where">
          <IconRow icon="home-outline" label={`${s.firstName}'s home`} value={`${s.neighbourhood} · exact address shared after confirming`} />
        </Section>

        <Section title={`Message to ${s.firstName}`} caption="We wrote this from Milo's profile. Edit anything you like.">
          <TextInput
            value={message}
            onChangeText={setMessage}
            multiline
            style={styles.message}
            accessibilityLabel={`Message to ${s.firstName}`}
            textAlignVertical="top"
          />
        </Section>
      </ScrollView>
      <BottomBar>
        <Button label="Send request" icon="paper-plane-outline" onPress={send} disabled={!slot || !message.trim()} />
        {!slot && (
          <AppText variant="caption" color="textSecondary" align="center" style={{ marginTop: space.xs }}>
            Choose a time to continue
          </AppText>
        )}
      </BottomBar>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: space.xl, paddingBottom: space.xxxl },
  sitterRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  avatar: { width: 56, height: 56, borderRadius: 28 },
  slot: {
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
  slotSelected: { backgroundColor: colors.coralTint, borderColor: colors.primary },
  message: {
    minHeight: 160,
    backgroundColor: colors.surface,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.sm,
    color: colors.text,
    ...type.bodySmall,
  },
});
