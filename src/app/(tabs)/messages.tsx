import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Logo } from '@/components/Logo';
import { Photo } from '@/components/Photo';
import { colors, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { visibleMessages } from '@/data/conversation';
import { getSitter, otherConversations } from '@/data/mock';

export default function Messages() {
  const insets = useSafeAreaInsets();
  const { meet, booking } = useApp();
  const sitter = meet ? getSitter(meet.sitterId) : null;
  const msgs = sitter ? visibleMessages(sitter, meet?.status, !!booking, meet?.message) : [];
  const last = msgs[msgs.length - 1];

  return (
    <ScrollView
      style={{ backgroundColor: colors.ivory, marginTop: insets.top }}
      contentContainerStyle={[styles.content, { paddingTop: space.md }]}>
      <AppText variant="h1" accessibilityRole="header" style={{ marginBottom: space.md }}>
        Messages
      </AppText>

      {sitter && last && (
        <Row
          onPress={() => router.push({ pathname: '/chat/[id]', params: { id: sitter.id } })}
          avatar={<Photo uri={sitter.photo} style={styles.avatar} />}
          name={sitter.name}
          preview={last.photo ? '📷 Sent a photo' : (last.from === 'me' ? 'You: ' : '') + last.text}
          time={last.time.split(' ')[0]}
          unread={last.from === 'them'}
        />
      )}

      {otherConversations.map((c) => (
        <Row
          key={c.id}
          avatar={
            <View style={[styles.avatar, styles.logoAvatar]}>
              <Logo variant="compact" size={30} />
            </View>
          }
          name={c.name}
          preview={c.preview}
          time={c.time}
        />
      ))}

      {!sitter && (
        <View style={styles.hint}>
          <Ionicons name="chatbubbles-outline" size={20} color={colors.textSecondary} />
          <AppText variant="bodySmall" color="textSecondary" style={{ flex: 1 }}>
            Conversations with sitters appear here once you request a meet-and-greet.
          </AppText>
        </View>
      )}
    </ScrollView>
  );
}

function Row({
  avatar,
  name,
  preview,
  time,
  unread,
  onPress,
}: {
  avatar: React.ReactNode;
  name: string;
  preview: string;
  time: string;
  unread?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${name}. ${preview}`}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: colors.coralTint }]}>
      {avatar}
      <View style={{ flex: 1, gap: 2 }}>
        <View style={styles.rowTop}>
          <AppText variant="h5" style={{ flex: 1 }}>
            {name}
          </AppText>
          <AppText variant="caption" color="textSecondary">
            {time}
          </AppText>
        </View>
        <AppText variant="bodySmall" color={unread ? 'text' : 'textSecondary'} numberOfLines={1}>
          {preview}
        </AppText>
      </View>
      {unread && <View style={styles.dot} accessibilityLabel="Unread" />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: screenPadding, paddingBottom: space.xxxl },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    paddingVertical: space.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
    minHeight: 72,
  },
  rowTop: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 52, height: 52, borderRadius: 26 },
  logoAvatar: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 10, height: 10, borderRadius: 5, backgroundColor: colors.primary },
  hint: { flexDirection: 'row', gap: space.xs, marginTop: space.xl, alignItems: 'center' },
});
