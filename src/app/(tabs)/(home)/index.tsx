import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { Card } from '@/components/Card';
import { Icon, IconName } from '@/components/Icon';
import { Logo } from '@/components/Logo';
import { Photo } from '@/components/Photo';
import { Section } from '@/components/Section';
import { SitterMiniCard } from '@/components/SitterMiniCard';
import { colors, pressedScale, radius, screenPadding, shadow, space, touchTarget } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { CareTypeId, getSitter, pet, petHeadline, photos, sitters, user } from '@/data/mock';
import { datesInfo } from '@/data/trip';
import { useTrip } from '@/hooks/useTrip';

const greeting = () => {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 18) return 'Good afternoon';
  return 'Good evening';
};

const careOptions: {
  id: CareTypeId;
  label: string;
  lines: string;
  caption: string;
  photo: string;
  icon: IconName;
}[] = [
  // `lines` is the label split into two even lines, so all three cards line up.
  { id: 'hosts', label: 'Sitter hosts', lines: 'Sitter\nhosts', caption: 'At their home', photo: photos.backyard, icon: 'home-outline' },
  { id: 'comes', label: 'Sitter comes to you', lines: 'Sitter comes\nto you', caption: 'At your home', photo: photos.livingRoom, icon: 'key-outline' },
  { id: 'day', label: 'Daytime care', lines: 'Daytime\ncare', caption: 'Day visits', photo: photos.daytime, icon: 'sunny-outline' },
];

const openSitter = (id: string) => router.push({ pathname: '/sitter/[id]', params: { id } });

export default function Home() {
  const insets = useSafeAreaInsets();
  const { booking, setCareType, petCare } = useApp();
  const headline = petHeadline(petCare);
  const trip = useTrip();
  const nearby = [...sitters].sort((a, b) => trip.distance(a) - trip.distance(b));

  return (
    <View style={{ flex: 1, backgroundColor: colors.coralTint }}>
      <ScrollView style={{ marginTop: insets.top, backgroundColor: colors.ivory }} contentContainerStyle={{ paddingBottom: space.xxxl }}>
        {/* Coral-tint header: greeting, search and Milo */}
        <View style={styles.header}>
          {/* Extends the tint upward so pulling down never shows ivory above the header */}
          <View style={styles.headerBleed} />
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

          <Pressable
            onPress={() => router.push({ pathname: '/find-sitter', params: { focus: '1' } })}
            accessibilityRole="search"
            accessibilityLabel="Search sitters or neighbourhoods"
            style={({ pressed }) => [styles.search, pressed && { transform: [{ scale: pressedScale }] }]}>
            <Icon name="search-outline" size={20} color={colors.textSecondary} />
            <AppText variant="body" color="textSecondary">
              Search sitters or neighbourhoods
            </AppText>
          </Pressable>

          <Card padded={false} onPress={() => router.push('/pet')} accessibilityLabel={`${pet.name}'s profile. ${pet.breed}${headline ? `, ${headline}` : ''}`}>
            <View style={styles.petRow}>
              <Photo uri={pet.photo} style={styles.petPhoto} />
              <View style={{ flex: 1, gap: 4 }}>
                <AppText variant="h5">{pet.name}</AppText>
                <AppText variant="bodySmall" color="textSecondary">
                  {pet.breed} · {pet.age}
                </AppText>
                {headline && <Badge label={headline} tone="warning" icon="alert-circle-outline" />}
              </View>
              <Icon name="chevron-forward" size={18} color={colors.textTertiary} />
            </View>
          </Card>
        </View>

        <View style={styles.content}>
          {booking && (
            <Card onPress={() => router.push('/(tabs)/bookings')} accessibilityLabel="Upcoming stay, view booking">
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: space.sm }}>
                <Icon name="checkmark-circle" size={28} color={colors.success} />
                <View style={{ flex: 1 }}>
                  <AppText variant="h6">Upcoming booking with {getSitter(booking.sitterId).firstName}</AppText>
                  <AppText variant="bodySmall" color="textSecondary">
                    {datesInfo(booking.dates).shortLabel}
                  </AppText>
                </View>
                <Icon name="chevron-forward" size={20} color={colors.textSecondary} />
              </View>
            </Card>
          )}

          <Section title="What kind of care?">
            <View style={styles.tiles}>
              {careOptions.map((c) => (
                <Pressable
                  key={c.id}
                  onPress={() => {
                    setCareType(c.id);
                    router.push('/search');
                  }}
                  accessibilityRole="button"
                  accessibilityLabel={`${c.label}, ${c.caption}`}
                  style={({ pressed }) => [styles.tile, pressed && { transform: [{ scale: pressedScale }] }]}>
                  <View>
                    <Photo uri={c.photo} style={styles.tilePhoto} />
                    <View style={styles.tileIcon}>
                      <Icon name={c.icon} size={16} color={colors.brandCoral} />
                    </View>
                  </View>
                  <View style={styles.tileBody}>
                    <AppText variant="h6" numberOfLines={2}>
                      {c.lines}
                    </AppText>
                    <AppText variant="caption" color="textSecondary" numberOfLines={1}>
                      {c.caption}
                    </AppText>
                  </View>
                </Pressable>
              ))}
            </View>
          </Section>

          <Section
            title={`Sitters near ${trip.area.name}`}
            right={
              <Pressable onPress={() => router.push('/find-sitter')} accessibilityRole="button" hitSlop={10} style={styles.seeAll}>
                <AppText variant="label" color="primary">
                  See all
                </AppText>
              </Pressable>
            }>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.carousel} contentContainerStyle={styles.carouselContent}>
              {nearby.map((s) => (
                <SitterMiniCard key={s.id} sitter={s} onPress={() => openSitter(s.id)} />
              ))}
            </ScrollView>
          </Section>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.coralTint,
    paddingHorizontal: screenPadding,
    paddingTop: space.sm,
    paddingBottom: space.xl,
    gap: space.lg,
    borderBottomLeftRadius: radius.sheet,
    borderBottomRightRadius: radius.sheet,
  },
  headerBleed: { position: 'absolute', top: -1000, height: 1000, left: 0, right: 0, backgroundColor: colors.coralTint },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    minHeight: touchTarget + 8,
    paddingHorizontal: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    ...shadow,
  },
  petRow: { flexDirection: 'row', alignItems: 'center', gap: space.md, padding: space.sm, paddingRight: space.md },
  petPhoto: { width: 72, height: 72, borderRadius: radius.input },
  content: { paddingHorizontal: screenPadding, paddingTop: space.xl, gap: space.xl },
  tiles: { flexDirection: 'row', gap: space.sm },
  tile: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.card,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow,
  },
  tilePhoto: { width: '100%', height: 96, borderTopLeftRadius: radius.card - 1, borderTopRightRadius: radius.card - 1 },
  tileIcon: {
    position: 'absolute',
    left: space.xs,
    bottom: -14,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  tileBody: { padding: space.sm, paddingTop: space.md, gap: 2 },
  seeAll: { minHeight: touchTarget, justifyContent: 'center' },
  carousel: { marginHorizontal: -screenPadding },
  carouselContent: { paddingHorizontal: screenPadding, gap: space.sm, paddingBottom: space.xxs },
});
