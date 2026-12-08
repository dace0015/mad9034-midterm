import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { Icon, IconName } from '@/components/Icon';
import { Photo } from '@/components/Photo';
import { IconRow, Section } from '@/components/Section';
import { Toast } from '@/components/Toast';
import { colors, radius, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { pet, petHeadline, petRoutine, user } from '@/data/mock';


export default function Profile() {
  const insets = useSafeAreaInsets();
  const { startScenario, testRun, petCare } = useApp();
  const [soonAt, setSoonAt] = useState<number | null>(null);
  const comingSoon = () => setSoonAt(Date.now());
  const start = (n: 1 | 3) => {
    startScenario(n);
    router.navigate('/');
    // Close anything left open in Find care (e.g. Results) from the last session.
    setTimeout(() => router.canDismiss() && router.dismissAll(), 100);
  };
  const headline = petHeadline(petCare);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        key={testRun}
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

        <Section
          title="My pets"
          right={
            <Pressable onPress={() => router.push('/pet')} accessibilityRole="button" hitSlop={10} style={styles.link}>
              <AppText variant="label" color="primary">
                Edit
              </AppText>
            </Pressable>
          }>
          <Card padded={false} onPress={() => router.push('/pet')} accessibilityLabel={`${pet.name}'s profile`}>
            <View style={styles.petTop}>
              <Photo uri={pet.photo} style={styles.petPhoto} label="Milo" />
              <View style={{ flex: 1, gap: 4 }}>
                <AppText variant="h4">{pet.name}</AppText>
                <AppText variant="bodySmall" color="textSecondary">
                  {pet.breed} · {pet.age}
                </AppText>
                {headline && <Badge label={headline} tone="warning" icon="alert-circle-outline" />}
              </View>
              <Icon name="chevron-forward" size={18} color={colors.textTertiary} />
            </View>
            <View style={styles.routine}>
              <AppText variant="h6" color="textSecondary">
                Routine and care plan
              </AppText>
              {petRoutine(petCare).map((r) => (
                <IconRow key={r.label} icon={r.icon} label={r.label} value={r.value} />
              ))}
            </View>
          </Card>
        </Section>

        <Section title="Settings">
          <Card padded={false}>
            <SettingRow icon="color-palette-outline" label="Style guide" onPress={() => router.push('/style-guide')} highlight />
            <SettingRow icon="card-outline" label="Payment methods" detail="Visa ···· 4242" onPress={comingSoon} />
            <SettingRow icon="notifications-outline" label="Notifications" onPress={comingSoon} />
            <SettingRow icon="lock-closed-outline" label="Privacy and security" onPress={comingSoon} />
            <SettingRow icon="help-circle-outline" label="Help centre" onPress={comingSoon} last />
          </Card>
        </Section>

        {/* For the person running a usability test: each start puts the app in the same state every time. */}
        <Section title="Test setup" caption="For the person running the test. Starting clears the last session.">
          <Card padded={false}>
            <SettingRow icon="refresh-outline" label="Start Scenario 1" detail="Finding care" onPress={() => start(1)} />
            <SettingRow icon="refresh-outline" label="Start Scenario 3" detail="Checking on Milo" onPress={() => start(3)} last />
          </Card>
        </Section>
      </ScrollView>
      {soonAt && <Toast id={soonAt} icon="time-outline" message="Coming soon. This part isn't in the prototype yet." onHide={() => setSoonAt(null)} />}
    </View>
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
      <Icon name={icon} size={22} color={highlight ? colors.brandCoral : colors.text} />
      <AppText variant="body" style={{ flex: 1 }}>
        {label}
      </AppText>
      {detail && (
        <AppText variant="bodySmall" color="textSecondary">
          {detail}
        </AppText>
      )}
      <Icon name="chevron-forward" size={18} color={colors.textTertiary} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: screenPadding, paddingBottom: space.xxxl, gap: space.xl },
  userRow: { flexDirection: 'row', alignItems: 'center', gap: space.md },
  userPhoto: { width: 80, height: 80, borderRadius: 40 },
  petTop: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.sm, paddingRight: space.md },
  link: { minHeight: 44, justifyContent: 'center' },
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
