import { useLocalSearchParams } from 'expo-router';
import { Fragment, useEffect, useRef, useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { Photo } from '@/components/Photo';
import { ScreenHeader } from '@/components/ScreenHeader';
import { IconRow } from '@/components/Section';
import { colors, radius, screenPadding, space, type } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { messagesWith, sitterMessageCount } from '@/data/conversation';
import { ChatMessage, getSitter } from '@/data/mock';
import { CareChange, careChangeItems, quickQuestions } from '@/data/stay';

export default function Chat() {
  // `draft` starts the message, e.g. from "Ask Sarah about this" in Stay updates.
  const { id, draft: startText } = useLocalSearchParams<{ id: string; draft?: string }>();
  const s = getSitter(id);
  const { meet, booking, markChatRead, sendStayMessage, answerCareChange } = useApp();
  // During a stay (Scenario 3) messages are kept and the sitter answers.
  const stay = booking?.sitterId === s.id ? booking.stay : undefined;
  const insets = useSafeAreaInsets();
  const [extra, setExtra] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState(startText ?? '');
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const thread = messagesWith(s, meet, booking);
  const msgs = [...thread, ...extra];
  const fromSitter = sitterMessageCount(thread);

  // Erin is reading this chat, so everything the sitter has sent so far counts as read
  // (including a reply that arrives while it's open).
  useEffect(() => {
    markChatRead(s.id, fromSitter);
  }, [markChatRead, s.id, fromSitter]);

  // Keep the newest message in view when the keyboard opens.
  useEffect(() => {
    const sub = Keyboard.addListener('keyboardDidShow', () => scroll.current?.scrollToEnd({ animated: true }));
    return () => sub.remove();
  }, []);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    if (stay) {
      sendStayMessage(text);
      // Make room for the sitter's reply and the care change card.
      Keyboard.dismiss();
    } else setExtra((e) => [...e, { id: `x${e.length}`, from: 'me', text, time: 'Now' }]);
    setDraft('');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: colors.ivory }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScreenHeader
        title={s.name}
        right={<Photo uri={s.photo} style={styles.headerAvatar} />}
      />
      <ScrollView
        ref={scroll}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}>
        <AppText variant="caption" color="textSecondary" align="center">
          Keep payments and messages on PawConnect for care protection.
        </AppText>
        {msgs.map((m) => {
          const mine = m.from === 'me';
          if (m.careChange) return <CareOffer key={m.id} status={stay?.careChange ?? 'none'} onAnswer={answerCareChange} />;
          return (
            <Fragment key={m.id}>
              {m.divider && (
                <AppText variant="caption" color="textSecondary" align="center" style={styles.divider}>
                  {m.divider}
                </AppText>
              )}
              <View style={[styles.bubbleWrap, mine ? styles.right : styles.left]}>
                {m.photo ? (
                  <Photo uri={m.photo} style={styles.photo} label="Photo update from the sitter" />
                ) : (
                  <View style={[styles.bubble, mine ? styles.mine : styles.theirs]}>
                    <AppText variant="bodySmall" color={mine ? 'white' : 'text'}>
                      {m.text}
                    </AppText>
                  </View>
                )}
                <AppText variant="caption" color="textSecondary" style={{ marginTop: 2 }}>
                  {m.time}
                </AppText>
              </View>
            </Fragment>
          );
        })}
        {stay?.waiting && (
          <AppText variant="caption" color="textSecondary" accessibilityLiveRegion="polite">
            {s.firstName} is typing…
          </AppText>
        )}
      </ScrollView>
      {/* Ready-made questions, for when Erin only has a moment. */}
      {stay?.phase === 'evening' && stay.careChange === 'none' && !stay.waiting && !draft && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          style={styles.quick}
          contentContainerStyle={styles.quickContent}>
          {quickQuestions.map((q) => (
            <Chip key={q} label={q} onPress={() => sendStayMessage(q)} />
          ))}
        </ScrollView>
      )}
      <View style={[styles.composer, { paddingBottom: Math.max(insets.bottom, space.sm) }]}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder={`Message ${s.firstName}`}
          placeholderTextColor={colors.textTertiary}
          // Fixed height when empty, so it shrinks back after sending.
          style={[styles.input, !draft && { height: 44 }]}
          // Grows with longer messages; Return still sends.
          multiline
          submitBehavior="submit"
          onSubmitEditing={send}
          returnKeyType="send"
          accessibilityLabel={`Message ${s.firstName}`}
        />
        <Pressable
          onPress={send}
          disabled={!draft.trim()}
          accessibilityRole="button"
          accessibilityLabel="Send message"
          style={[styles.send, !draft.trim() && { backgroundColor: colors.disabledBg }]}>
          <Icon name="arrow-up" size={20} color={draft.trim() ? colors.white : colors.textTertiary} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

/** The sitter's suggested change. Erin decides; the outcome stays visible in the chat. */
function CareOffer({ status, onAnswer }: { status: CareChange; onAnswer: (approve: boolean) => void }) {
  return (
    <Card style={styles.offer}>
      <View>
        <AppText variant="h6">Change Milo&apos;s dinner</AppText>
        <AppText variant="caption" color="textSecondary">
          For the rest of this stay
        </AppText>
      </View>
      {careChangeItems.map((c) => (
        <IconRow key={c} icon="paw-outline" label={c} />
      ))}
      {status === 'offered' ? (
        <View style={styles.offerButtons}>
          <Button label="No, thanks" size="small" variant="outline" onPress={() => onAnswer(false)} style={{ flex: 1 }} />
          <Button label="Approve" size="small" onPress={() => onAnswer(true)} style={{ flex: 1 }} />
        </View>
      ) : (
        <View style={styles.offerResult}>
          <Icon
            name={status === 'approved' ? 'checkmark-circle' : 'close'}
            size={18}
            color={status === 'approved' ? colors.success : colors.textSecondary}
          />
          <AppText variant="label" color={status === 'approved' ? 'success' : 'textSecondary'}>
            {status === 'approved' ? 'Approved · added to his care plan' : 'Not changed'}
          </AppText>
        </View>
      )}
    </Card>
  );
}

const styles = StyleSheet.create({
  divider: { marginTop: space.md, marginBottom: space.xxs },
  offer: { gap: space.sm, alignSelf: 'stretch' },
  offerButtons: { flexDirection: 'row', gap: space.xs },
  offerResult: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
  quick: { flexGrow: 0, flexShrink: 0 },
  quickContent: { gap: space.xs, paddingHorizontal: screenPadding, paddingVertical: space.xs },
  headerAvatar: { width: 36, height: 36, borderRadius: 18, marginRight: 4 },
  content: { padding: screenPadding, gap: space.sm },
  bubbleWrap: { maxWidth: '80%' },
  left: { alignSelf: 'flex-start' },
  right: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  bubble: { paddingHorizontal: space.sm + 2, paddingVertical: space.xs + 2, borderRadius: 18 },
  mine: { backgroundColor: colors.primary, borderBottomRightRadius: 6 },
  theirs: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderBottomLeftRadius: 6 },
  photo: { width: 220, height: 160, borderRadius: radius.card },
  composer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: space.xs,
    paddingHorizontal: screenPadding,
    paddingTop: space.sm,
    backgroundColor: colors.surface,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  input: {
    flex: 1,
    minHeight: 44,
    maxHeight: 112,
    paddingTop: space.xs + 2,
    paddingBottom: space.xs + 2,
    borderRadius: radius.sheet,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.ivory,
    paddingHorizontal: space.md,
    color: colors.text,
    ...type.bodySmall,
  },
  send: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
});
