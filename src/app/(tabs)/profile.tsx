import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { Photo } from '@/components/Photo';
import { IconRow, Section } from '@/components/Section';
import { colors, radius, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { pet, user } from '@/data/mock';

type IconName = ComponentProps<typeof Ionicons>['name'];

export default function Profile() {
  const insets = useSafeAreaInsets();
  const { resetDemo } = useApp();

  return (
    <ScrollView
      style={{ backgroundColor: colors.ivory, marginTop: insets.top }}
      contentContainerStyle={[styles.content, { paddingTop: space.md }]}>
      <AppText variant="h1" accessibilityRole="header">
        Profile
      </AppText>

      <View style={styles.userRow}>
        <Photo uri={user.photo} style={styles.userPhoto} label="Erin's profile photo" />
        <View style={{ flex: 1, gap: 2 }}>
          <AppText variant="h3">
            {user.firstName} {user.lastName}
          </AppText>
          <AppText variant="bodySmall" color="textSecondary">
            {user.area} · Member since {user.memberSince}
          </AppText>
          <Badge label="ID verified" icon="shield-checkmark-outline" />
        </View>
      </View>

      <Section title="My pets">
        <Card padded={false}>
          <View style={styles.petTop}>
            <Photo uri={pet.photo} style={styles.petPhoto} label="Milo" />
            <View style={{ flex: 1, gap: 4 }}>
              <AppText variant="h4">{pet.name}</AppText>
              <AppText variant="bodySmall" color="textSecondary">
                {pet.breed} · {pet.age}
              </AppText>
              <Badge label={pet.temperament} tone="warning" icon="alert-circle-outline" />
            </View>
          </View>
          <View style={styles.routine}>
            <AppText variant="h6" color="textSecondary">
              Routine and care plan
            </AppText>
            {pet.routine.map((r) => (
              <IconRow key={r.label} icon={r.icon} label={r.label} value={r.value} />
            ))}
          </View>
        </Card>
      </Section>

      <Section title="Settings">
        <Card padded={false}>
          <SettingRow icon="color-palette-outline" label="Style guide" onPress={() => router.push('/style-guide')} highlight />
          <SettingRow icon="card-outline" label="Payment methods" detail="Visa ···· 4242" />
          <SettingRow icon="notifications-outline" label="Notifications" />
          <SettingRow icon="lock-closed-outline" label="Privacy and security" />
          <SettingRow icon="help-circle-outline" label="Help centre" />
          <SettingRow
            icon="refresh-outline"
            label="Restart demo"
            detail="Clears bookings"
            onPress={() => {
              resetDemo();
              router.navigate('/(tabs)');
            }}
            last
          />
        </Card>
      </Section>
    </ScrollView>
  );
}

function SettingRow({
  icon,
  label,
  detail,
  onPress,
  highlight,
  last,
}: {
  icon: IconName;
  label: string;
  detail?: string;
  onPress?: () => void;
  highlight?: boolean;
  last?: boolean;
}) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.setting, !last && styles.settingBorder, pressed && { backgroundColor: colors.ivory }]}>
      <Ionicons name={icon} size={22} color={highlight ? colors.brandCoral : colors.text} />
      <AppText variant="body" style={{ flex: 1 }}>
        {label}
      </AppText>
      {detail && (
        <AppText variant="bodySmall" color="textSecondary">
          {detail}
        </AppText>
      )}
      <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: screenPadding, paddingBottom: space.xxxl, gap: space.xl },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  userPhoto: { width: 80, height: 80, borderRadius: 40 },
  petTop: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.sm },
  petPhoto: { width: 84, height: 84, borderRadius: radius.input },
  routine: {
    gap: space.sm,
    padding: space.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  setting: { flexDirection: 'row', alignItems: 'center', gap: space.sm, paddingHorizontal: space.md, minHeight: 56 },
  settingBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
});
