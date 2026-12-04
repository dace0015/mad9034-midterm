import { createContext, ReactNode, useContext, useMemo, useState } from 'react';

import { CareTypeId, defaultNeeds, meetSlots } from '@/data/mock';

export type MeetStatus = 'none' | 'requested' | 'confirmed' | 'completed';

type MeetGreet = {
  sitterId: string;
  slotId: string;
  message: string;
  status: MeetStatus;
  comfortable: boolean;
};

type Booking = { sitterId: string; reference: string; careType: CareTypeId };

type AppState = {
  careType: CareTypeId;
  setCareType: (c: CareTypeId) => void;
  needs: string[];
  setNeeds: (n: string[]) => void;
  meet: MeetGreet | null;
  requestMeet: (sitterId: string, slotId: string, message: string) => void;
  confirmMeet: () => void;
  completeMeet: (comfortable: boolean) => void;
  booking: Booking | null;
  confirmBooking: (sitterId: string) => void;
  resetDemo: () => void;
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [careType, setCareType] = useState<CareTypeId>('hosts');
  const [needs, setNeeds] = useState<string[]>(defaultNeeds);
  const [meet, setMeet] = useState<MeetGreet | null>(null);
  const [booking, setBooking] = useState<Booking | null>(null);

  const value = useMemo<AppState>(
    () => ({
      careType,
      setCareType,
      needs,
      setNeeds,
      meet,
      requestMeet: (sitterId, slotId, message) =>
        setMeet({ sitterId, slotId, message, status: 'requested', comfortable: false }),
      confirmMeet: () => setMeet((m) => (m ? { ...m, status: 'confirmed' } : m)),
      completeMeet: (comfortable) => setMeet((m) => (m ? { ...m, status: 'completed', comfortable } : m)),
      booking,
      confirmBooking: (sitterId) => setBooking({ sitterId, reference: 'PC-48213', careType }),
      resetDemo: () => {
        setCareType('hosts');
        setNeeds(defaultNeeds);
        setMeet(null);
        setBooking(null);
      },
    }),
    [careType, needs, meet, booking]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

export const slotFor = (id?: string) => meetSlots.find((s) => s.id === id) ?? meetSlots[0];
