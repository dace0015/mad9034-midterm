import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { Icon } from '@/components/Icon';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SitterCard } from '@/components/SitterCard';
import { colors, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { byMatch, getCareType, getSitter, matchFor, pet, sitters } from '@/data/mock';
import { useTrip } from '@/hooks/useTrip';

type FilterKey = 'available' | 'near' | 'anxious';
const filterLabels: Record<FilterKey, string> = {
  available: 'Available these dates',
  near: 'Within 5 km',
  anxious: 'Anxious-dog experience',
};

export default function Results() {
  const { careType, petCare, meet } = useApp();
  const care = getCareType(careType);
  const trip = useTrip();
  // A sitter Erin met and marked "Not a fit" moves to the end of the list.
  const notFitId = meet?.status === 'completed' && meet.feeling === 'notFit' ? meet.sitterId : null;
  const [comparing, setComparing] = useState<string[]>([]);
  const toggleCompare = (id: string) =>
    setComparing((c) => (c.includes(id) ? c.filter((x) => x !== id) : c.length >= 3 ? c : [...c, id]));
  const { distance } = trip;
  const [filters, setFilters] = useState<Record<FilterKey, boolean>>({ available: true, near: false, anxious: false });
  const toggle = (k: FilterKey) => setFilters((f) => ({ ...f, [k]: !f[k] }));

  const list = sitters
    .filter((s) => (!filters.available || s.available) && (!filters.near || distance(s) <= 5) && (!filters.anxious || s.anxiousDogExperience))
    .sort((a, b) => Number(a.id === notFitId) - Number(b.id === notFitId) || byMatch(petCare, distance)(a, b));

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title={`Sitters near ${trip.area.name}`} />
      <View style={styles.summary}>
        <Icon name={care.id === 'day' ? 'sunny-outline' : 'moon-outline'} size={16} color={colors.textSecondary} />
        <AppText variant="bodySmall" color="textSecondary">
          {care.label} · {trip.info.shortDates} · {trip.length}
        </AppText>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters} style={{ flexGrow: 0, flexShrink: 0 }}>
        {(Object.keys(filterLabels) as FilterKey[]).map((k) => (
          <Chip key={k} label={filterLabels[k]} selected={filters[k]} onPress={() => toggle(k)} />
        ))}
      </ScrollView>
      <ScrollView contentContainerStyle={styles.list}>
        <View style={styles.sortRow}>
          <AppText variant="label" accessibilityLiveRegion="polite">
            {list.length} {list.length === 1 ? 'sitter' : 'sitters'} available
          </AppText>
          <View style={styles.sort}>
            <Icon name="swap-vertical-outline" size={16} color={colors.textSecondary} />
            <AppText variant="bodySmall" color="textSecondary">
              Sorted by best match
            </AppText>
          </View>
        </View>
        <AppText variant="caption" color="textSecondary">
          Sitters who fit {pet.name}&apos;s needs come first. Prices are the total for your stay, fees included.
        </AppText>
        {list.map((s, i) => (
          <SitterCard
            key={s.id}
            sitter={s}
            onPress={() => router.push({ pathname: '/sitter/[id]', params: { id: s.id } })}
            compare={{ selected: comparing.includes(s.id), onToggle: () => toggleCompare(s.id) }}
            note={s.id === notFitId ? `You met ${s.firstName} · not a fit for ${pet.name}` : undefined}
            bestFit={i === 0 && s.id !== notFitId && matchFor(s, petCare).all}
          />
        ))}
        {list.length === 0 && (
          <View style={styles.empty}>
            <Icon name="search-outline" size={32} color={colors.textTertiary} />
            <AppText variant="h5">No sitters match all filters</AppText>
            <Button label="Clear filters" variant="secondary" size="small" onPress={() => setFilters({ available: true, near: false, anxious: false })} />
          </View>
        )}
      </ScrollView>
      {comparing.length > 0 && (
        <BottomBar aboveTabBar>
          <View style={styles.compareBar}>
            <AppText variant="bodySmall" color="textSecondary" style={{ flex: 1 }} numberOfLines={2}>
              {comparing.length === 1
                ? `${getSitter(comparing[0]).firstName} selected. Pick one more to compare.`
                : comparing.map((id) => getSitter(id).firstName).join(', ')}
            </AppText>
            <Button
              label={`Compare${comparing.length > 1 ? ` ${comparing.length}` : ''}`}
              size="small"
              disabled={comparing.length < 2}
              onPress={() => router.push({ pathname: '/compare', params: { ids: comparing.join(',') } })}
            />
          </View>
        </BottomBar>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  summary: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: screenPadding, paddingTop: space.sm },
  filters: { gap: space.xs, paddingHorizontal: screenPadding, paddingVertical: space.sm },
  list: { paddingHorizontal: screenPadding, paddingBottom: space.xxxl, gap: space.md },
  sortRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sort: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  compareBar: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  empty: { alignItems: 'center', gap: space.sm, paddingVertical: space.xxl },
});
