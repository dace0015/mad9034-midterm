import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';

import { CareTypeId, defaultNeeds, meetSlots } from '@/data/mock';
import { AreaId, Dates, defaultDates, homeArea } from '@/data/trip';

export type MeetStatus = 'none' | 'requested' | 'confirmed' | 'completed';

/** How the pet felt at the meet-and-greet (Erin's answer on the "How did it go?" screen). */
export type MeetFeeling = 'comfortable' | 'unsure' | 'notFit';

export type MeetGreet = {
  sitterId: string;
  slotId: string;
  message: string;
  status: MeetStatus;
  /** Set after the visit; null until then. */
  feeling: MeetFeeling | null;
  /** What Erin noticed during the visit (optional chips). */
  notes: string[];
};

type Booking = { sitterId: string; reference: string; careType: CareTypeId; dates: Dates; areaId: AreaId; /** True if Erin booked without a meet-and-greet. */ skippedMeet: boolean };

type AppState = {
  careType: CareTypeId;
  setCareType: (c: CareTypeId) => void;
  /** Stay dates (days in December 2026). Default: Erin's weekend, Fri Dec 11 – Sun Dec 13. */
  dates: Dates;
  /** Picking dates also marks them as chosen. */
  setDates: (d: Dates) => void;
  /**
   * False until Erin picks dates (calendar) or accepts them in Care search ("Show sitters").
   * Until then, sitters reached from Home show nightly rates and ask her to pick dates.
   */
  datesChosen: boolean;
  confirmDates: () => void;
  /** Area to search from. Default: Erin's home, Glebe. */
  areaId: AreaId;
  setAreaId: (a: AreaId) => void;
  needs: string[];
  setNeeds: (n: string[]) => void;
  meet: MeetGreet | null;
  requestMeet: (sitterId: string, slotId: string, message: string) => void;
  confirmMeet: () => void;
  /** True when the sitter replied and Erin hasn't opened the meet-and-greet yet (drives the Bookings tab badge). */
  meetUpdate: boolean;
  clearMeetUpdate: () => void;
  completeMeet: (feeling: MeetFeeling, notes: string[]) => void;
  /** Sitter messages Erin has seen, per sitter id (drives the Messages tab badge). */
  seenMessages: Record<string, number>;
  markChatRead: (sitterId: string, count: number) => void;
  booking: Booking | null;
  confirmBooking: (sitterId: string, skippedMeet: boolean) => void;
  resetDemo: () => void;
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [careType, setCareTypeState] = useState<CareTypeId>('hosts');
  const [dates, setDatesState] = useState<Dates>(defaultDates);
  const [datesChosen, setDatesChosen] = useState(false);
  const [areaId, setAreaId] = useState<AreaId>(homeArea);
  const [needs, setNeeds] = useState<string[]>(defaultNeeds);
  const [meet, setMeet] = useState<MeetGreet | null>(null);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [meetUpdate, setMeetUpdate] = useState(false);
  const [seenMessages, setSeenMessages] = useState<Record<string, number>>({});

  // Simulate the sitter replying a few seconds after Erin sends a request,
  // wherever she is in the app. The Bookings tab then shows a badge.
  useEffect(() => {
    if (meet?.status !== 'requested') return;
    const t = setTimeout(() => {
      setMeet((m) => (m && m.status === 'requested' ? { ...m, status: 'confirmed' } : m));
      setMeetUpdate(true);
    }, 4000);
    return () => clearTimeout(t);
  }, [meet?.status]);

  const value = useMemo<AppState>(
    () => ({
      careType,
      // Overnight care needs at least one night, so stretch a single-day range.
      setCareType: (c) => {
        setCareTypeState(c);
        if (c !== 'day') setDatesState((d) => (d.end > d.start ? d : { start: d.start, end: Math.min(d.start + 1, 31) }));
      },
      dates,
      setDates: (d) => {
        setDatesState(d);
        setDatesChosen(true);
      },
      datesChosen,
      confirmDates: () => setDatesChosen(true),
      areaId,
      setAreaId,
      needs,
      setNeeds,
      meet,
      requestMeet: (sitterId, slotId, message) =>
        setMeet({ sitterId, slotId, message, status: 'requested', feeling: null, notes: [] }),
      confirmMeet: () => setMeet((m) => (m ? { ...m, status: 'confirmed' } : m)),
      meetUpdate,
      clearMeetUpdate: () => setMeetUpdate(false),
      completeMeet: (feeling, notes) => setMeet((m) => (m ? { ...m, status: 'completed', feeling, notes } : m)),
      seenMessages,
      // Returns the same object when nothing changed, so calling it from an effect can't loop.
      markChatRead: (sitterId, count) => setSeenMessages((prev) => (prev[sitterId] === count ? prev : { ...prev, [sitterId]: count })),
      booking,
      confirmBooking: (sitterId, skippedMeet) => setBooking({ sitterId, reference: 'PC-48213', careType, dates, areaId, skippedMeet }),
      resetDemo: () => {
        setCareTypeState('hosts');
        setDatesState(defaultDates);
        setDatesChosen(false);
        setAreaId(homeArea);
        setNeeds(defaultNeeds);
        setMeet(null);
        setBooking(null);
        setMeetUpdate(false);
        setSeenMessages({});
      },
    }),
    [careType, dates, datesChosen, areaId, needs, meet, booking, meetUpdate, seenMessages]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export const slotFor = (id?: string) => meetSlots.find((s) => s.id === id) ?? meetSlots[0];
