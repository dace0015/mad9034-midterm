import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Button } from '@/components/Button';
import { Chip } from '@/components/Chip';
import { ScreenHeader } from '@/components/ScreenHeader';
import { SitterCard } from '@/components/SitterCard';
import { colors, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { getCareType, sitters } from '@/data/mock';
import { useTrip } from '@/hooks/useTrip';

type FilterKey = 'available' | 'near' | 'anxious';
const filterLabels: Record<FilterKey, string> = {
  available: 'Available these dates',
  near: 'Within 5 km',
  anxious: 'Anxious-dog experience',
};

export default function Results() {
  const care = getCareType(useApp().careType);
  const trip = useTrip();
  const { distance } = trip;
  const [filters, setFilters] = useState<Record<FilterKey, boolean>>({ available: true, near: false, anxious: false });
  const toggle = (k: FilterKey) => setFilters((f) => ({ ...f, [k]: !f[k] }));

  const list = sitters
    .filter((s) => (!filters.available || s.available) && (!filters.near || distance(s) <= 5) && (!filters.anxious || s.anxiousDogExperience))
    .sort((a, b) => b.rating - a.rating || distance(a) - distance(b));

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title={`Sitters near ${trip.area.name}`} />
      <View style={styles.summary}>
        <Ionicons name={care.id === 'day' ? 'sunny-outline' : 'moon-outline'} size={16} color={colors.textSecondary} />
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
            <Ionicons name="swap-vertical-outline" size={16} color={colors.textSecondary} />
            <AppText variant="bodySmall" color="textSecondary">
              Sorted by best match
            </AppText>
          </View>
        </View>
        <AppText variant="caption" color="textSecondary">
          Prices show the total for your stay, including fees.
        </AppText>
        {list.map((s) => (
          <SitterCard key={s.id} sitter={s} onPress={() => router.push({ pathname: '/sitter/[id]', params: { id: s.id } })} />
        ))}
        {list.length === 0 && (
          <View style={styles.empty}>
            <Ionicons name="search-outline" size={32} color={colors.textTertiary} />
            <AppText variant="h5">No sitters match all filters</AppText>
            <Button label="Clear filters" variant="outline" size="small" onPress={() => setFilters({ available: true, near: false, anxious: false })} />
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  summary: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: screenPadding, paddingTop: space.sm },
  filters: { gap: space.xs, paddingHorizontal: screenPadding, paddingVertical: space.sm },
  list: { paddingHorizontal: screenPadding, paddingBottom: space.xxxl, gap: space.md },
  sortRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  sort: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  empty: { alignItems: 'center', gap: space.sm, paddingVertical: space.xxl },
});
