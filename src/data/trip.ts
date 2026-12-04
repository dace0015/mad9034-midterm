/**
 * Trip dates and search area.
 * The prototype only books December 2026, so a date is just the day of the month.
 */

export type Dates = { start: number; end: number };

/** Erin's weekend trip (Scenario 1). */
// Fri Dec 11 – Sun Dec 13, 2026 (the brief said "Fri Dec 12", but Dec 12, 2026 is a Saturday).
export const defaultDates: Dates = { start: 11, end: 13 };

/** Meet-and-greet slots run Dec 5–9, so stays can start from Dec 10. */
export const firstBookableDay = 10;
export const daysInMonth = 31;
export const monthLabel = 'December 2026';

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const weekdayOf = (day: number) => weekdays[new Date(2026, 11, day).getDay()];
/** 0 = Sunday. Used to offset the first row of the calendar grid. */
export const firstWeekday = new Date(2026, 11, 1).getDay();

export const dayLabel = (day: number) => `${weekdayOf(day)}, Dec ${day}`;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** Every label the screens need for a date range. */
export function datesInfo(d: Dates) {
  const nights = d.end - d.start;
  const days = d.end - d.start + 1;
  const single = d.start === d.end;
  return {
    nights,
    days,
    nightsLabel: plural(nights, 'night'),
    daysLabel: plural(days, 'day'),
    datesLabel: single ? `${dayLabel(d.start)}, 2026` : `${dayLabel(d.start)} – ${dayLabel(d.end)}, 2026`,
    shortLabel: single ? dayLabel(d.start) : `${dayLabel(d.start)} – ${dayLabel(d.end)}`,
    shortDates: single ? `Dec ${d.start}` : `Dec ${d.start} – ${d.end}`,
    startDay: weekdayOf(d.start),
    endDay: weekdayOf(d.end),
    /** Free cancellation until 3 days before the stay starts. */
    cancelBy: dayLabel(Math.max(d.start - 3, 1)),
  };
}

/** Overnight care needs at least one night; daytime care can be a single day. */
export const isValidRange = (d: Dates, overnight: boolean) => (overnight ? d.end > d.start : d.end >= d.start);

// ---------------------------------------------------------------------------
// Areas

export type AreaId = 'glebe' | 'centretown' | 'byward' | 'hintonburg' | 'westboro' | 'oldOttawaSouth' | 'altaVista';

/**
 * Ottawa neighbourhoods Erin can search from. `toSitter` holds the rough driving
 * distance (km) to each sitter's neighbourhood, so "Within 5 km" changes with the area.
 */
export const areas: { id: AreaId; name: string; toSitter: Record<string, number> }[] = [
  { id: 'glebe', name: 'Glebe', toSitter: { sarah: 1.8, liam: 3.6, priya: 4.4, daniel: 6.2 } },
  { id: 'centretown', name: 'Centretown', toSitter: { sarah: 3.2, liam: 2.6, priya: 4.6, daniel: 6.4 } },
  { id: 'byward', name: 'ByWard Market', toSitter: { sarah: 4.8, liam: 3.9, priya: 6.0, daniel: 5.9 } },
  { id: 'hintonburg', name: 'Hintonburg', toSitter: { sarah: 4.6, liam: 0.7, priya: 2.3, daniel: 8.3 } },
  { id: 'westboro', name: 'Westboro', toSitter: { sarah: 6.0, liam: 2.1, priya: 0.8, daniel: 9.5 } },
  { id: 'oldOttawaSouth', name: 'Old Ottawa South', toSitter: { sarah: 0.6, liam: 4.9, priya: 6.2, daniel: 4.3 } },
  { id: 'altaVista', name: 'Alta Vista', toSitter: { sarah: 3.9, liam: 8.0, priya: 9.8, daniel: 1.1 } },
];

/** Erin's home area — the default for every search. */
export const homeArea: AreaId = 'glebe';

export const getArea = (id: AreaId) => areas.find((a) => a.id === id) ?? areas[0];

/** Distance from the chosen area to a sitter, in km. */
export const distanceTo = (areaId: AreaId, sitterId: string) => getArea(areaId).toSitter[sitterId] ?? 5;
