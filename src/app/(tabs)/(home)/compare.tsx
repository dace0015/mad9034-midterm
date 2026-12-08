import { router, useLocalSearchParams } from 'expo-router';
import { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Icon } from '@/components/Icon';
import { Photo } from '@/components/Photo';
import { ScreenHeader } from '@/components/ScreenHeader';
import { colors, screenPadding, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { getSitter, matchFor, pet, Sitter } from '@/data/mock';
import { useTrip } from '@/hooks/useTrip';

/**
 * Side-by-side compare of 2–3 sitters picked on Results (Scenario 1, task 4).
 * Every sitter gets the same rows in the same order, so price, fit and trust are easy to scan.
 */
export default function Compare() {
  const { ids } = useLocalSearchParams<{ ids?: string }>();
  const list = (ids ?? '').split(',').filter(Boolean).map((id) => getSitter(id));
  const { petCare } = useApp();
  const trip = useTrip();

  const totals = list.map((s) => trip.price(s).total);
  const fits = list.map((s) => matchFor(s, petCare));
  const kms = list.map((s) => trip.distance(s));
  const ratings = list.map((s) => s.rating);
  // "Best" tags only when one value stands out, so a tie doesn't tag everyone.
  const bestIndex = (values: number[], better: 'low' | 'high') => {
    const target = better === 'low' ? Math.min(...values) : Math.max(...values);
    return values.filter((v) => v === target).length === 1 ? values.indexOf(target) : -1;
  };
  const cheapest = bestIndex(totals, 'low');
  const bestFit = bestIndex(fits.map((f) => f.met), 'high');
  const closest = bestIndex(kms, 'low');
  const topRated = bestIndex(ratings, 'high');

  const otherPets = (s: Sitter) => s.home.find((h) => h.icon === 'paw-outline')?.label ?? '—';

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title={`Compare ${list.length} sitters`} />
      <ScrollView contentContainerStyle={styles.content}>
        <AppText variant="bodySmall" color="textSecondary">
          {trip.datesChosen ? `${trip.info.shortDates} · ${trip.length}. ` : ''}
          Fit is based on {pet.name}&apos;s profile.
        </AppText>

        <Card padded={false}>
          {/* Who */}
          <View style={[styles.cells, styles.head]}>
            {list.map((s) => (
              <View key={s.id} style={styles.cell}>
                <Photo uri={s.photo} style={styles.avatar} label={s.name} />
                <AppText variant="h5" align="center">
                  {s.firstName}
                </AppText>
                <AppText variant="caption" color="textSecondary" align="center">
                  {s.neighbourhood}
                </AppText>
              </View>
            ))}
          </View>

          <Row label={trip.datesChosen ? 'Total for your stay' : `Rate per ${trip.price(list[0]).unit}`}>
            {list.map((s, i) => {
              const p = trip.price(s);
              return (
                <Cell key={s.id} tag={i === cheapest ? 'Lowest' : undefined}>
                  <AppText variant="h4">{trip.datesChosen ? `$${p.total}` : `$${p.rate}`}</AppText>
                  <AppText variant="caption" color="textSecondary">
                    {trip.datesChosen ? 'fees included' : 'pick dates for a total'}
                  </AppText>
                </Cell>
              );
            })}
          </Row>

          <Row label={`Fits ${pet.name}'s needs`}>
            {list.map((s, i) => {
              const f = fits[i];
              return (
                <Cell key={s.id} tag={i === bestFit ? 'Best fit' : undefined}>
                  <View style={styles.inline}>
                    <Icon
                      name={f.all ? 'checkmark-circle' : 'alert-circle-outline'}
                      size={16}
                      color={f.all ? colors.sage : colors.warning}
                    />
                    <AppText variant="label">
                      {f.met} of {f.total}
                    </AppText>
                  </View>
                  {f.gaps.map((g) => (
                    <AppText key={g.id} variant="caption" style={{ color: colors.warning }}>
                      {g.note}
                    </AppText>
                  ))}
                </Cell>
              );
            })}
          </Row>

          <Row label="Rating">
            {list.map((s, i) => (
              <Cell key={s.id} tag={i === topRated ? 'Top rated' : undefined}>
                <View style={styles.inline}>
                  <Icon name="star" size={14} color={colors.text} />
                  <AppText variant="label">{s.rating.toFixed(1)}</AppText>
                </View>
                <AppText variant="caption" color="textSecondary">
                  {s.reviewCount} reviews
                </AppText>
              </Cell>
            ))}
          </Row>

          <Row label="Distance">
            {list.map((s, i) => (
              <Cell key={s.id} tag={i === closest ? 'Closest' : undefined}>
                <AppText variant="label">{kms[i]} km</AppText>
              </Cell>
            ))}
          </Row>

          <Row label="Experience">
            {list.map((s) => (
              <Cell key={s.id}>
                <AppText variant="bodySmall">{s.experienceBadge}</AppText>
              </Cell>
            ))}
          </Row>

          <Row label="Other pets">
            {list.map((s) => (
              <Cell key={s.id}>
                <AppText variant="bodySmall">{otherPets(s)}</AppText>
              </Cell>
            ))}
          </Row>

          <Row label="Home">
            {list.map((s) => (
              <Cell key={s.id}>
                <AppText variant="bodySmall">{s.home[0]?.label}</AppText>
              </Cell>
            ))}
          </Row>

          <Row label="Replies">
            {list.map((s) => (
              <Cell key={s.id}>
                <AppText variant="bodySmall">{s.responseTime.replace('Usually replies within ', 'Within ')}</AppText>
              </Cell>
            ))}
          </Row>

          <View style={[styles.cells, styles.actions]}>
            {list.map((s) => (
              <View key={s.id} style={styles.cell}>
                <Button
                  label={`View ${s.firstName}`}
                  size="small"
                  variant="secondary"
                  onPress={() => router.push({ pathname: '/sitter/[id]', params: { id: s.id } })}
                  style={{ alignSelf: 'stretch' }}
                />
              </View>
            ))}
          </View>
        </Card>
      </ScrollView>
    </View>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View style={styles.row}>
      <AppText variant="h6" color="textSecondary">
        {label}
      </AppText>
      <View style={styles.cells}>{children}</View>
    </View>
  );
}

function Cell({ children, tag }: { children: ReactNode; tag?: string }) {
  return (
    <View style={[styles.cell, { alignItems: 'flex-start' }]}>
      {children}
      {tag && (
        <View style={{ marginTop: space.xxs }}>
          <Badge label={tag} tone="sage" />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: space.md, paddingBottom: space.xxxl },
  head: { padding: space.md },
  cells: { flexDirection: 'row', gap: space.sm },
  cell: { flex: 1, alignItems: 'center', gap: 2 },
  avatar: { width: 64, height: 64, borderRadius: 32, marginBottom: space.xxs },
  row: {
    gap: space.xs,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  inline: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  actions: { padding: space.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border },
});
