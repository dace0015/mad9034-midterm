/**
 * Trip dates and search area.
 * Dates follow the real calendar, so the prototype never shows a trip in the past.
 *
 * A date is a day number counted from the 1st of the current month. It can run past the
 * month's end: in December, 32 means January 1. `toDate` turns it back into a real date.
 * "Today" is read when the app loads.
 */

export type Dates = { start: number; end: number };

const now = new Date();
export const today = now.getDate();
const toDate = (day: number) => new Date(now.getFullYear(), now.getMonth(), day);

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const weekdayOf = (day: number) => weekdays[toDate(day).getDay()].slice(0, 3);
/** "Dec 11" */
export const monthDay = (day: number) => `${months[toDate(day).getMonth()].slice(0, 3)} ${toDate(day).getDate()}`;
/** "Fri, Dec 11" */
export const dayLabel = (day: number) => `${weekdayOf(day)}, ${monthDay(day)}`;
/** "Friday, December 11" */
export const longDayLabel = (day: number) => `${weekdays[toDate(day).getDay()]}, ${months[toDate(day).getMonth()]} ${toDate(day).getDate()}`;

/** Meet-and-greets happen tomorrow or the day after, so stays can start the day after that. */
export const firstBookableDay = today + 3;

/** Erin's weekend trip (Scenario 1): the first Friday to Sunday that leaves time for a meet-and-greet. */
const friday = firstBookableDay + ((5 - toDate(firstBookableDay).getDay() + 7) % 7);
export const defaultDates: Dates = { start: friday, end: friday + 2 };

/** One calendar page. 0 = the current month, 1 = next month. */
export function calendarMonth(offset: number) {
  const first = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const length = new Date(now.getFullYear(), now.getMonth() + offset + 1, 0).getDate();
  let before = 0; // days in the months between the current one and this page
  for (let m = 0; m < offset; m++) before += new Date(now.getFullYear(), now.getMonth() + m + 1, 0).getDate();
  return {
    label: `${months[first.getMonth()]} ${first.getFullYear()}`,
    /** Empty cells before the 1st (the grid starts on Sunday). */
    blanks: first.getDay(),
    days: Array.from({ length }, (_, i) => before + i + 1),
  };
}

/** Which calendar page a day is on. */
export const monthOffset = (day: number) => {
  const d = toDate(day);
  return (d.getFullYear() - now.getFullYear()) * 12 + d.getMonth() - now.getMonth();
};

/** The number shown in the calendar, e.g. 32 in December shows as 1. */
export const dayOfMonth = (day: number) => toDate(day).getDate();

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

/** Every label the screens need for a date range. */
export function datesInfo(d: Dates) {
  const nights = d.end - d.start;
  const days = d.end - d.start + 1;
  const single = d.start === d.end;
  const sameMonth = monthOffset(d.start) === monthOffset(d.end);
  const shortLabel = single ? dayLabel(d.start) : `${dayLabel(d.start)} – ${dayLabel(d.end)}`;
  return {
    nights,
    days,
    nightsLabel: plural(nights, 'night'),
    daysLabel: plural(days, 'day'),
    datesLabel: `${shortLabel}, ${toDate(d.end).getFullYear()}`,
    shortLabel,
    shortDates: single ? monthDay(d.start) : `${monthDay(d.start)} – ${sameMonth ? dayOfMonth(d.end) : monthDay(d.end)}`,
    startDay: weekdayOf(d.start),
    endDay: weekdayOf(d.end),
    /** Free cancellation until the day before the stay, so it's still open after the meet-and-greet. */
    cancelBy: dayLabel(d.start - 1),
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
