import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';

import { colors, radius, screenPadding, space } from '@/constants/theme';
import { Dates, dayOfMonth, longDayLabel, weekdayOf } from '@/data/trip';
import { AppText } from './AppText';

type Props = {
  dates: Dates;
  selected: number;
  onSelect: (day: number) => void;
  /** Marked in the heading. Later days can't be opened yet. */
  today: number;
};

const cellWidth = 48;
const gap = space.xxs;

/**
 * The days of a stay, weekday over date, with the full date of the open day below.
 * A week fits across the screen; longer stays scroll sideways and open on the selected day.
 */
export function DayStrip({ dates, selected, onSelect, today }: Props) {
  const { width } = useWindowDimensions();
  const count = dates.end - dates.start + 1;
  const days = Array.from({ length: count }, (_, i) => dates.start + i);
  const overflow = Math.max(count * (cellWidth + gap) - gap + screenPadding * 2 - width, 0);
  // Start with the selected day near the middle, without scrolling past either end.
  const [offset] = useState(() => ({ y: 0, x: Math.min(Math.max((selected - dates.start) * (cellWidth + gap) - width / 2 + cellWidth, 0), overflow) }));

  return (
    <View style={{ gap: space.sm }}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentOffset={offset}
        style={styles.strip}
        contentContainerStyle={styles.content}>
        {days.map((d) => {
          const on = d === selected;
          const later = d > today;
          const color = later ? 'textTertiary' : on ? 'coralTintText' : 'text';
          return (
            <Pressable
              key={d}
              onPress={() => onSelect(d)}
              disabled={later}
              accessibilityRole="button"
              accessibilityLabel={d === today ? `Today, ${longDayLabel(d)}` : longDayLabel(d)}
              accessibilityState={{ selected: on, disabled: later }}
              style={({ pressed }) => [styles.cell, later && styles.later, (on || pressed) && styles.on]}>
              <AppText variant="caption" color={color}>
                {weekdayOf(d)}
              </AppText>
              <AppText variant="h5" color={color}>
                {dayOfMonth(d)}
              </AppText>
            </Pressable>
          );
        })}
      </ScrollView>
      <View style={styles.heading}>
        <AppText variant="h5" style={{ flex: 1 }} accessibilityLiveRegion="polite">
          {selected === today ? 'Today · ' : ''}
          {longDayLabel(selected)}
        </AppText>
        <AppText variant="bodySmall" color="textSecondary">
          Day {selected - dates.start + 1} of {count}
        </AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: { flexGrow: 0, marginHorizontal: -screenPadding },
  content: { gap, paddingHorizontal: screenPadding },
  cell: {
    width: cellWidth,
    minHeight: 60,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  on: { backgroundColor: colors.coralTint, borderColor: colors.primary },
  later: { backgroundColor: 'transparent' },
  heading: { flexDirection: 'row', alignItems: 'baseline', gap: space.xs },
});
