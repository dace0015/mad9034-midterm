import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, space } from '@/constants/theme';
import { CareTypeId, careTypes } from '@/data/mock';
import { calendarMonth, Dates, dayLabel, dayOfMonth, datesInfo, firstBookableDay, isValidRange, monthDay, monthOffset } from '@/data/trip';
import { AppText } from './AppText';
import { Button } from './Button';
import { Chip } from './Chip';
import { IconButton } from './ScreenHeader';
import { Sheet } from './Sheet';

type Props = {
  visible: boolean;
  /** Current dates, or null to open with nothing selected (Erin hasn't picked any yet). */
  value: Dates | null;
  /** Overnight care needs a start and a later end; daytime care can be one day. */
  overnight: boolean;
  /**
   * Pass the current care type to also let Erin choose it here (used on a sitter profile
   * reached from Home, where she hasn't picked a care type yet). Leave out in Care search.
   */
  careType?: CareTypeId;
  onClose: () => void;
  onDone: (d: Dates, care?: CareTypeId) => void;
};

const lastPage = 2;
const weekHeader = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

/** Calendar sheet for picking stay dates, up to two months ahead. Tap a first day, then a last day. */
export function DatePickerSheet({ visible, value, overnight: overnightProp, careType, onClose, onDone }: Props) {
  const [start, setStart] = useState<number | null>(value?.start ?? null);
  const [end, setEnd] = useState<number | null>(value?.end ?? null);
  const openingMonth = monthOffset(value?.start ?? firstBookableDay);
  const [page, setPage] = useState(openingMonth);
  const [care, setCare] = useState<CareTypeId | undefined>(careType);
  const overnight = care ? care !== 'day' : overnightProp;

  const pickCare = (c: CareTypeId) => {
    setCare(c);
    // A single day isn't a valid overnight stay: keep the first day and ask for the last.
    if (c !== 'day' && start !== null && end === start) setEnd(null);
  };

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
  const month = calendarMonth(page);
  const cells: (number | null)[] = [...Array(month.blanks).fill(null), ...month.days];

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      onShow={() => {
        setStart(value?.start ?? null);
        setEnd(value?.end ?? null);
        setCare(careType);
        setPage(openingMonth);
      }}
      title={care ? 'Care and dates' : 'When do you need care?'}
      subtitle={overnight ? 'Tap the drop-off day, then the pick-up day.' : 'Tap the first day, then the last day.'}>
      {care && (
        <View style={{ gap: space.xs }}>
          <AppText variant="label">Type of care</AppText>
          <View style={styles.careRow} accessibilityRole="radiogroup">
            {careTypes.map((c) => (
              <Chip key={c.id} label={c.label} selected={care === c.id} onPress={() => pickCare(c.id)} />
            ))}
          </View>
        </View>
      )}
      <View>
        <AppText variant="label" color="primary" accessibilityLiveRegion="polite">
          {summary}
        </AppText>
        <View style={styles.monthRow}>
          <AppText variant="h5" style={{ flex: 1 }}>
            {month.label}
          </AppText>
          {page > monthOffset(firstBookableDay) && <IconButton icon="chevron-back" label="Previous month" onPress={() => setPage(page - 1)} />}
          {page < lastPage && <IconButton icon="chevron-forward" label="Next month" onPress={() => setPage(page + 1)} />}
        </View>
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
                  {dayOfMonth(d)}
                </AppText>
              </Pressable>
            </View>
          );
        })}
      </View>

      <AppText variant="caption" color="textSecondary">
        Stays can start from {monthDay(firstBookableDay)}, after your meet-and-greet.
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
        <Button label="Done" onPress={() => draft && onDone(draft, care)} disabled={!valid} style={{ flex: 2 }} />
      </View>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  monthRow: { flexDirection: 'row', alignItems: 'center', minHeight: 44 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  // 14.28% (not exactly 1/7) so rounding never pushes Saturday onto the next row.
  cell: { width: "14.28%", height: 44, alignItems: 'center', justifyContent: 'center' },
  band: { position: 'absolute', top: 4, bottom: 4, left: 0, right: 0, backgroundColor: colors.coralTint },
  day: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  dayEdge: { backgroundColor: colors.primary },
  actions: { flexDirection: 'row', gap: space.xs },
  careRow: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
});
