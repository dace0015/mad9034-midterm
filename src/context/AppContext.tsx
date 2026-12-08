import { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';

import { messagesWith, sitterMessageCount } from '@/data/conversation';
import { CareTypeId, defaultMeetMessage, defaultNeeds, defaultPetCare, getSitter, meetSlots, needsFromPet, PetCare } from '@/data/mock';
import { acceptCareChange, declineCareChange, newStay, replyTo, sendToSitter, settleStay, Stay } from '@/data/stay';
import { AreaId, Dates, defaultDates, homeArea } from '@/data/trip';

export type MeetStatus = 'none' | 'requested' | 'confirmed' | 'completed';

/** How the pet felt at the meet-and-greet (Erin's answer on the "How did it go?" screen). */
export type MeetFeeling = 'goodFit' | 'notFit';

export type MeetGreet = {
  sitterId: string;
  slotId: string;
  message: string;
  status: MeetStatus;
  /** Set after the visit; null until then. */
  feeling: MeetFeeling | null;
};

type Booking = { sitterId: string; reference: string; careType: CareTypeId; dates: Dates; areaId: AreaId; /** True if Erin booked without a meet-and-greet. */ skippedMeet: boolean; /** Set while the stay is happening (Scenario 3). */ stay?: Stay };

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
  /** Milo's editable profile: traits, routine, settling notes, health. */
  petCare: PetCare;
  /** Saves the profile and refreshes the needs pre-filled in Care search. */
  savePetCare: (c: PetCare) => void;
  needs: string[];
  setNeeds: (n: string[]) => void;
  meet: MeetGreet | null;
  requestMeet: (sitterId: string, slotId: string, message: string) => void;
  confirmMeet: () => void;
  /** True when the sitter replied and Erin hasn't opened the meet-and-greet yet (drives the Bookings tab badge). */
  meetUpdate: boolean;
  clearMeetUpdate: () => void;
  completeMeet: (feeling: MeetFeeling) => void;
  /** Sitter messages Erin has seen, per sitter id (drives the Messages tab badge). */
  seenMessages: Record<string, number>;
  markChatRead: (sitterId: string, count: number) => void;
  booking: Booking | null;
  confirmBooking: (sitterId: string, skippedMeet: boolean) => void;
  /** Scenario 3: send a message during the stay. The sitter answers a moment later. */
  sendStayMessage: (text: string) => void;
  answerCareChange: (approve: boolean) => void;
  /** Erin opened Stay updates, so nothing there is new. */
  markStaySeen: () => void;
  /** Goes up with each test start, so tab screens reset their scroll position. */
  testRun: number;
  /** Test setup: puts the app at the start of Scenario 1 (nothing booked) or 3 (Milo is with Sarah). */
  startScenario: (n: 1 | 3) => void;
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [careType, setCareTypeState] = useState<CareTypeId>('hosts');
  const [dates, setDatesState] = useState<Dates>(defaultDates);
  const [datesChosen, setDatesChosen] = useState(false);
  const [areaId, setAreaId] = useState<AreaId>(homeArea);
  const [petCare, setPetCare] = useState<PetCare>(defaultPetCare);
  const [needs, setNeeds] = useState<string[]>(defaultNeeds);
  const [meet, setMeet] = useState<MeetGreet | null>(null);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [meetUpdate, setMeetUpdate] = useState(false);
  const [testRun, setTestRun] = useState(0);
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

  // Scenario 3: the sitter answers a moment after Erin's last message.
  const stay = booking?.stay;
  const updateStay = (fn: (s: Stay) => Stay) => setBooking((b) => (b?.stay ? { ...b, stay: fn(b.stay) } : b));
  useEffect(() => {
    if (!stay?.waiting) return;
    const t = setTimeout(() => updateStay(replyTo), 2200);
    return () => clearTimeout(t);
  }, [stay?.waiting]);

  // Once the care change is answered and the chat is quiet, skip ahead to bedtime.
  const readyToSettle = stay?.phase === 'evening' && !stay.waiting && (stay.careChange === 'approved' || stay.careChange === 'declined');
  useEffect(() => {
    if (!readyToSettle) return;
    const t = setTimeout(() => updateStay(settleStay), 9000);
    return () => clearTimeout(t);
  }, [readyToSettle]);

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
      petCare,
      savePetCare: (c) => {
        setPetCare(c);
        setNeeds(needsFromPet(c));
      },
      needs,
      setNeeds,
      meet,
      requestMeet: (sitterId, slotId, message) =>
        setMeet({ sitterId, slotId, message, status: 'requested', feeling: null }),
      confirmMeet: () => setMeet((m) => (m ? { ...m, status: 'confirmed' } : m)),
      meetUpdate,
      clearMeetUpdate: () => setMeetUpdate(false),
      completeMeet: (feeling) => setMeet((m) => (m ? { ...m, status: 'completed', feeling } : m)),
      seenMessages,
      // Returns the same object when nothing changed, so calling it from an effect can't loop.
      markChatRead: (sitterId, count) => setSeenMessages((prev) => (prev[sitterId] === count ? prev : { ...prev, [sitterId]: count })),
      booking,
      confirmBooking: (sitterId, skippedMeet) => setBooking({ sitterId, reference: 'PC-48213', careType, dates, areaId, skippedMeet }),
      sendStayMessage: (text) => updateStay((s) => sendToSitter(s, text)),
      answerCareChange: (approve) => updateStay(approve ? acceptCareChange : declineCareChange),
      markStaySeen: () => updateStay((s) => (s.seen ? s : { ...s, seen: true })),
      testRun,
      startScenario: (n) => {
        setCareTypeState('hosts');
        setDatesState(defaultDates);
        setDatesChosen(false);
        setAreaId(homeArea);
        setPetCare(defaultPetCare);
        setNeeds(defaultNeeds);
        setMeetUpdate(false);
        setTestRun((r) => r + 1);
        if (n === 1) {
          setMeet(null);
          setBooking(null);
          setSeenMessages({});
          return;
        }
        // Scenario 3 always starts with Sarah booked, so every tester sees the same story.
        const sitter = getSitter('sarah');
        const started = {
          sitterId: sitter.id,
          reference: 'PC-48213',
          careType: 'hosts' as const,
          dates: defaultDates,
          areaId: homeArea,
          skippedMeet: false,
          stay: newStay(),
        };
        setMeet({ sitterId: sitter.id, slotId: 'a', message: defaultMeetMessage(sitter.firstName), status: 'completed', feeling: 'goodFit' });
        setBooking(started);
        setSeenMessages({ [sitter.id]: sitterMessageCount(messagesWith(sitter, null, started)) });
      },
    }),
    [careType, dates, datesChosen, areaId, petCare, needs, meet, booking, meetUpdate, seenMessages, testRun]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export const slotFor = (id?: string) => meetSlots.find((s) => s.id === id) ?? meetSlots[0];
