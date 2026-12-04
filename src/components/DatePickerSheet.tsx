import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, space } from '@/constants/theme';
import {
  Dates,
  dayLabel,
  daysInMonth,
  datesInfo,
  firstBookableDay,
  firstWeekday,
  isValidRange,
  monthLabel,
} from '@/data/trip';
import { AppText } from './AppText';
import { Button } from './Button';
import { Sheet } from './Sheet';

type Props = {
  visible: boolean;
  /** Current dates, or null to open with nothing selected (Erin hasn't picked any yet). */
  value: Dates | null;
  /** Overnight care needs a start and a later end; daytime care can be one day. */
  overnight: boolean;
  onClose: () => void;
  onDone: (d: Dates) => void;
};

const weekHeader = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

/** Calendar sheet for picking stay dates in December 2026. Tap a first day, then a last day. */
export function DatePickerSheet({ visible, value, overnight, onClose, onDone }: Props) {
  const [start, setStart] = useState<number | null>(value?.start ?? null);
  const [end, setEnd] = useState<number | null>(value?.end ?? null);

  const tap = (d: number) => {
    if (start === null || end !== null) {
      setStart(d);
      setEnd(null);
    } else if (d < start) {
      setStart(d);
    } else if (d === start) {
      if (!overnight) setEnd(d);
    } else {
      setEnd(d);
    }
  };

  const draft = start !== null && end !== null ? { start, end } : null;
  const valid = !!draft && isValidRange(draft, overnight);
  const info = draft ? datesInfo(draft) : null;

  const summary = !start
    ? 'Pick the first day'
    : !draft
      ? `${dayLabel(start)} – pick the last day`
      : `${info!.shortLabel} · ${overnight ? info!.nightsLabel : info!.daysLabel}`;

  // Leading blanks so the 1st lands on the right weekday.
  const cells: (number | null)[] = [...Array(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      onShow={() => {
        setStart(value?.start ?? null);
        setEnd(value?.end ?? null);
      }}
      title="When do you need care?"
      subtitle={overnight ? 'Tap the drop-off day, then the pick-up day.' : 'Tap the first day, then the last day.'}>
      <View style={styles.monthRow}>
        <AppText variant="h5">{monthLabel}</AppText>
        <AppText variant="label" color="primary" accessibilityLiveRegion="polite">
          {summary}
        </AppText>
      </View>

      <View style={styles.grid}>
        {weekHeader.map((w, i) => (
          <View key={`h${i}`} style={styles.cell}>
            <AppText variant="caption" color="textSecondary">
              {w}
            </AppText>
          </View>
        ))}
        {cells.map((d, i) => {
          if (d === null) return <View key={`b${i}`} style={styles.cell} />;
          const disabled = d < firstBookableDay;
          const isEdge = d === start || d === end;
          const inRange = start !== null && end !== null && d > start && d < end;
          // The tinted band joins the start and end circles.
          const band = start !== null && end !== null && start !== end && d >= start && d <= end;
          return (
            <View key={d} style={styles.cell}>
              {band && (
                <View
                  style={[styles.band, d === start && { left: '50%' }, d === end && { right: '50%' }]}
                  pointerEvents="none"
                />
              )}
              <Pressable
                onPress={() => tap(d)}
                disabled={disabled}
                accessibilityRole="button"
                accessibilityLabel={dayLabel(d)}
                accessibilityState={{ disabled, selected: isEdge || inRange }}
                style={[styles.day, isEdge && styles.dayEdge]}>
                <AppText variant="label" color={disabled ? 'textTertiary' : isEdge ? 'white' : 'text'}>
                  {d}
                </AppText>
              </Pressable>
            </View>
          );
        })}
      </View>

      <AppText variant="caption" color="textSecondary">
        Stays can start from Dec {firstBookableDay}, after your meet-and-greet.
      </AppText>

      <View style={styles.actions}>
        <Button
          label="Clear"
          variant="ghost"
          onPress={() => {
            setStart(null);
            setEnd(null);
          }}
          style={{ flex: 1 }}
        />
        <Button label="Done" onPress={() => draft && onDone(draft)} disabled={!valid} style={{ flex: 2 }} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  monthRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: space.sm, flexWrap: 'wrap' },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  // 14.28% (not exactly 1/7) so rounding never pushes Saturday onto the next row.
  cell: { width: "14.28%", height: 44, alignItems: 'center', justifyContent: 'center' },
  band: { position: 'absolute', top: 4, bottom: 4, left: 0, right: 0, backgroundColor: colors.coralTint },
  day: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  dayEdge: { backgroundColor: colors.primary },
  actions: { flexDirection: 'row', gap: space.xs },
});
