import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SitterCard } from '@/components/SitterCard';
import { colors, radius, screenPadding, space, touchTarget, type } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { getCareType, sitters } from '@/data/mock';
import { useTrip } from '@/hooks/useTrip';

const neighbourhoods = Array.from(new Set(sitters.map((s) => s.neighbourhood)));

/**
 * Search sitters by name or neighbourhood, then open a profile.
 * Opened from Home's search bar (focus=1) the keyboard comes up ready to type;
 * from "See all" Erin is browsing, so the list shows without the keyboard.
 */
export default function FindSitter() {
  const { careType } = useApp();
  const care = getCareType(careType);
  const trip = useTrip();
  const { focus } = useLocalSearchParams<{ focus?: string }>();
  const typing = focus === '1';
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const matches = sitters
    .filter((s) => !q || s.name.toLowerCase().includes(q) || s.neighbourhood.toLowerCase().includes(q))
    .sort((a, b) => trip.distance(a) - trip.distance(b));

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title={typing ? 'Search sitters' : `Sitters near ${trip.area.name}`} />
      <View style={styles.searchWrap}>
        <View style={styles.search}>
          <Icon name="search-outline" size={20} color={colors.textSecondary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Name or neighbourhood"
            placeholderTextColor={colors.textTertiary}
            autoFocus={typing}
            autoCorrect={false}
            returnKeyType="search"
            style={styles.input}
            accessibilityLabel="Search sitters by name or neighbourhood"
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} accessibilityRole="button" accessibilityLabel="Clear search" hitSlop={10} style={styles.clear}>
              <Icon name="close-circle" size={20} color={colors.textTertiary} />
            </Pressable>
          )}
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips} style={{ flexGrow: 0, flexShrink: 0, marginHorizontal: -screenPadding }}>
          {neighbourhoods.map((n) => (
            <Chip key={n} label={n} icon="location-outline" selected={query === n} onPress={() => setQuery(query === n ? '' : n)} />
          ))}
        </ScrollView>

        <AppText variant="caption" color="textSecondary">
          {matches.length} {matches.length === 1 ? 'sitter' : 'sitters'} ·{' '}
          {trip.datesChosen ? `prices for ${care.label.toLowerCase()}, ${trip.info.shortDates}` : `rates for ${care.label.toLowerCase()}`}
        </AppText>

        {matches.length === 0 ? (
          <View style={styles.empty}>
            <Icon name="search-outline" size={32} color={colors.brandCoral} />
            <AppText variant="h5" align="center">
              No sitters match “{query.trim()}”
            </AppText>
            <AppText variant="bodySmall" color="textSecondary" align="center">
              Try a name or an Ottawa neighbourhood like Westboro.
            </AppText>
          </View>
        ) : (
          matches.map((s) => (
            <SitterCard key={s.id} sitter={s} onPress={() => router.push({ pathname: '/sitter/[id]', params: { id: s.id } })} />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  searchWrap: { paddingHorizontal: screenPadding, paddingTop: space.sm, paddingBottom: space.xs },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
    minHeight: touchTarget + 4,
    paddingHorizontal: space.md,
    backgroundColor: colors.surface,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
  },
  input: { flex: 1, color: colors.text, paddingVertical: space.sm, ...type.body },
  clear: { width: 28, height: 28, alignItems: 'center', justifyContent: 'center' },
  content: { paddingHorizontal: screenPadding, paddingTop: space.xs, paddingBottom: space.xxxl, gap: space.md },
  chips: { gap: space.xs, paddingHorizontal: screenPadding },
  empty: { alignItems: 'center', gap: space.xs, paddingVertical: space.xxl },
});
