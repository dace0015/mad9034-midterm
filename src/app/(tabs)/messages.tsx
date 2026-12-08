import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Icon, IconName } from '@/components/Icon';
import { Logo } from '@/components/Logo';
import { Photo } from '@/components/Photo';
import { Toast } from '@/components/Toast';
import { colors, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { conversationSitters, hasUnread, messagesWith } from '@/data/conversation';
import { otherConversations } from '@/data/mock';

export default function Messages() {
  const insets = useSafeAreaInsets();
  const { meet, booking, seenMessages } = useApp();
  const [soonAt, setSoonAt] = useState<number | null>(null);
  const sitters = conversationSitters(meet, booking);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        style={{ backgroundColor: colors.ivory, marginTop: insets.top }}
        contentContainerStyle={[styles.content, { paddingTop: space.md }]}>
        <AppText variant="h1" accessibilityRole="header" style={{ marginBottom: space.md }}>
          Messages
        </AppText>

        {sitters.map((sitter) => {
          const msgs = messagesWith(sitter, meet, booking);
          const last = msgs[msgs.length - 1];
          if (!last) return null;
          return (
            <Row
              key={sitter.id}
              onPress={() => router.push({ pathname: '/chat/[id]', params: { id: sitter.id } })}
              avatar={<Photo uri={sitter.photo} style={styles.avatar} />}
              name={sitter.name}
              preview={last.photo ? 'Sent a photo' : last.careChange ? "Suggested a change to Milo's dinner" : (last.from === 'me' ? 'You: ' : '') + last.text}
              previewIcon={last.photo ? 'camera-outline' : undefined}
              time={last.time.split(' ')[0]}
              unread={hasUnread(sitter, meet, booking, seenMessages)}
            />
          );
        })}

        {otherConversations.map((c) => (
          <Row
            key={c.id}
            onPress={() => setSoonAt(Date.now())}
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

        {sitters.length === 0 && (
          <View style={styles.hint}>
            <Icon name="chatbubbles-outline" size={20} color={colors.textSecondary} />
            <AppText variant="bodySmall" color="textSecondary" style={{ flex: 1 }}>
              Conversations with sitters appear here once you request a meet-and-greet.
            </AppText>
          </View>
        )}
      </ScrollView>
      {soonAt && <Toast id={soonAt} icon="time-outline" message="Coming soon. This part isn't in the prototype yet." onHide={() => setSoonAt(null)} />}
    </View>
  );
}

function Row({
  avatar,
  name,
  preview,
  previewIcon,
  time,
  unread,
  onPress,
}: {
  avatar: React.ReactNode;
  name: string;
  preview: string;
  /** Small icon before the preview, e.g. a camera for a photo. */
  previewIcon?: IconName;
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
        <View style={styles.preview}>
          {previewIcon && <Icon name={previewIcon} size={16} color={unread ? colors.text : colors.textSecondary} />}
          <AppText variant="bodySmall" color={unread ? 'text' : 'textSecondary'} numberOfLines={1} style={{ flex: 1 }}>
            {preview}
          </AppText>
        </View>
      </View>
      {unread && <View style={styles.dot} accessibilityLabel="Unread" />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  preview: { flexDirection: 'row', alignItems: 'center', gap: space.xxs },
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
