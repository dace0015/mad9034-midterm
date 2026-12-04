import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Photo } from '@/components/Photo';
import { ScreenHeader } from '@/components/ScreenHeader';
import { colors, radius, screenPadding, space, type } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { messagesWith, sitterMessageCount } from '@/data/conversation';
import { ChatMessage, getSitter } from '@/data/mock';

export default function Chat() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const s = getSitter(id);
  const { meet, booking, markChatRead } = useApp();
  const insets = useSafeAreaInsets();
  const [extra, setExtra] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState('');
  const scroll = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const thread = messagesWith(s, meet, booking);
  const msgs = [...thread, ...extra];
  const fromSitter = sitterMessageCount(thread);

  // Erin is reading this chat, so everything the sitter has sent so far counts as read
  // (including a reply that arrives while it's open).
  useEffect(() => {
    markChatRead(s.id, fromSitter);
  }, [markChatRead, s.id, fromSitter]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setExtra((e) => [...e, { id: `x${e.length}`, from: 'me', text, time: 'Now' }]);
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
        onContentSizeChange={() => scroll.current?.scrollToEnd({ animated: true })}>
        <AppText variant="caption" color="textSecondary" align="center">
          Keep payments and messages on PawConnect for care protection.
        </AppText>
        {msgs.map((m) => {
          const mine = m.from === 'me';
          return (
            <View key={m.id} style={[styles.bubbleWrap, mine ? styles.right : styles.left]}>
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
          );
        })}
      </ScrollView>
      <View style={[styles.composer, { paddingBottom: Math.max(insets.bottom, space.sm) }]}>
        <TextInput
          value={draft}
          onChangeText={setDraft}
          placeholder={`Message ${s.firstName}`}
          placeholderTextColor={colors.textTertiary}
          style={styles.input}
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
          <Ionicons name="arrow-up" size={20} color={draft.trim() ? colors.white : colors.textTertiary} />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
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
    alignItems: 'center',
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
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.ivory,
    paddingHorizontal: space.md,
    color: colors.text,
    ...type.bodySmall,
  },
  send: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
});
