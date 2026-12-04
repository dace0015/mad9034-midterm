import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { Logo } from '@/components/Logo';
import { Photo } from '@/components/Photo';
import { Section } from '@/components/Section';
import { colors, radius, screenPadding, shadow, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { getSitter, pet, user } from '@/data/mock';

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
};

const careTypes: { id: string; label: string; caption: string; icon: ComponentProps<typeof Ionicons>['name'] }[] = [
  { id: 'hosts', label: 'Sitter hosts', caption: 'Overnight at their home', icon: 'home-outline' },
  { id: 'comes', label: 'Sitter comes to you', caption: 'Overnight at your home', icon: 'key-outline' },
  { id: 'day', label: 'Daytime care', caption: 'Drop-in or day stay', icon: 'sunny-outline' },
];

export default function Home() {
  const insets = useSafeAreaInsets();
  const { booking } = useApp();

  return (
    <ScrollView
      style={{ backgroundColor: colors.ivory }}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + space.sm }]}>
      <View style={styles.topRow}>
        <Logo variant="compact" size={36} />
        <Photo uri={user.photo} style={styles.avatar} label="Your profile photo" />
      </View>

      <View style={{ gap: space.xxs }}>
        <AppText variant="h1" accessibilityRole="header">
          {greeting()}, {user.firstName}
        </AppText>
        <AppText variant="body" color="textSecondary">
          Find calm, trusted care for {pet.name}.
        </AppText>
      </View>

      {/* Search card */}
      <Pressable
        onPress={() => router.push('/search')}
        accessibilityRole="search"
        accessibilityLabel="Where and when? Start a search for care"
        style={({ pressed }) => [styles.search, pressed && { transform: [{ scale: 0.98 }] }]}>
        <View style={styles.searchIcon}>
          <Ionicons name="search" size={22} color={colors.white} />
        </View>
        <View style={{ flex: 1 }}>
          <AppText variant="h5">Where and when?</AppText>
          <AppText variant="bodySmall" color="textSecondary">
            {user.area} · Add dates
          </AppText>
        </View>
        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
      </Pressable>

      {booking && (
        <Card onPress={() => router.push('/(tabs)/bookings')} accessibilityLabel="Upcoming stay, view booking">
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
            <Ionicons name="checkmark-circle" size={28} color={colors.success} />
            <View style={{ flex: 1 }}>
              <AppText variant="h6">Upcoming stay with {getSitter(booking.sitterId).firstName}</AppText>
              <AppText variant="bodySmall" color="textSecondary">
                Fri, Dec 12 – Sun, Dec 14
              </AppText>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
          </View>
        </Card>
      )}

      <Section title="What kind of care?">
        <View style={{ gap: space.sm }}>
          {careTypes.map((c) => (
            <Card key={c.id} onPress={() => router.push('/search')} accessibilityLabel={`${c.label}, ${c.caption}`}>
              <View style={styles.careRow}>
                <View style={styles.careIcon}>
                  <Ionicons name={c.icon} size={22} color={colors.brandCoral} />
                </View>
                <View style={{ flex: 1 }}>
                  <AppText variant="h5">{c.label}</AppText>
                  <AppText variant="bodySmall" color="textSecondary">
                    {c.caption}
                  </AppText>
                </View>
                <Ionicons name="chevron-forward" size={18} color={colors.textTertiary} />
              </View>
            </Card>
          ))}
        </View>
      </Section>

      <Section title="Your pet">
        <Card padded={false} onPress={() => router.push('/(tabs)/profile')} accessibilityLabel={`${pet.name}, ${pet.breed}, ${pet.temperament}`}>
          <View style={styles.petRow}>
            <Photo uri={pet.photo} style={styles.petPhoto} />
            <View style={{ flex: 1, gap: 4 }}>
              <AppText variant="h4">{pet.name}</AppText>
              <AppText variant="bodySmall" color="textSecondary">
                {pet.breed} · {pet.age}
              </AppText>
              <Badge label={pet.temperament} tone="warning" icon="alert-circle-outline" />
            </View>
          </View>
        </Card>
      </Section>

      <Section title="Why PawConnect">
        <View style={styles.trustRow}>
          <Trust icon="shield-checkmark-outline" title="Verified sitters" text="ID and background checked" />
          <Trust icon="people-outline" title="Meet first" text="Free meet-and-greet before you book" />
          <Trust icon="camera-outline" title="Daily updates" text="Photos while you're away" />
        </View>
      </Section>
    </ScrollView>
  );
}

function Trust({ icon, title, text }: { icon: ComponentProps<typeof Ionicons>['name']; title: string; text: string }) {
  return (
    <View style={styles.trust}>
      <Ionicons name={icon} size={22} color={colors.sage} />
      <AppText variant="h6">{title}</AppText>
      <AppText variant="caption" color="textSecondary">
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: screenPadding, paddingBottom: space.xxxl, gap: space.xl },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    backgroundColor: colors.surface,
    borderRadius: radius.card + 4,
    borderWidth: 1,
    borderColor: colors.border,
    padding: space.md,
    minHeight: 76,
    ...shadow,
  },
  searchIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  careRow: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  careIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.input,
    backgroundColor: colors.coralTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  petRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.sm },
  petPhoto: { width: 84, height: 84, borderRadius: radius.input },
  trustRow: { flexDirection: 'row', gap: space.xs },
  trust: {
    flex: 1,
    gap: 4,
    padding: space.sm,
    backgroundColor: colors.sageTint,
    borderRadius: radius.card,
  },
});
