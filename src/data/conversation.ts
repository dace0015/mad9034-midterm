import type { MeetGreet, MeetStatus } from '@/context/AppContext';
import { ChatMessage, conversationSeed, getSitter, meetSlots, Sitter } from './mock';

/**
 * Shows only the messages that have "happened" so far in the flow.
 * `sentText` replaces the first message with what Erin actually sent.
 */
export function visibleMessages(s: Sitter, status: MeetStatus | undefined, booked: boolean, sentText?: string, slotId?: string): ChatMessage[] {
  const all = conversationSeed(s, meetSlots.find((m) => m.id === slotId)?.date).map((m, i) => (i === 0 && sentText ? { ...m, text: sentText } : m));
  if (booked) return all;
  if (status === 'completed') return all.slice(0, 3);
  if (status === 'confirmed') return all.slice(0, 2);
  if (status === 'requested') return all.slice(0, 1);
  return [];
}

/** Erin booked straight away (no meet-and-greet), so the chat starts from the booking. */
const bookedWithoutMeet = (s: Sitter): ChatMessage[] => [
  {
    id: 'b1',
    from: 'me',
    text: `Hi ${s.firstName}! I've just booked a stay for Milo. He's a shy rescue, so slow introductions and a few treats help a lot. His full routine is in the care plan.`,
    time: 'Now',
  },
  {
    id: 'b2',
    from: 'them',
    text: `Thanks Erin! I've read Milo's care plan. If you'd like, you could drop by before the stay so he can sniff around and meet me first. No rush, we'll go at his pace.`,
    time: 'Now',
  },
];

type Booking = { sitterId: string; skippedMeet: boolean; stay?: { messages: ChatMessage[] } } | null;

/** The messages Erin should see with one sitter, given where she is in the flow. */
export function messagesWith(s: Sitter, meet: MeetGreet | null, booking: Booking): ChatMessage[] {
  const booked = booking?.sitterId === s.id;
  if (booked && booking.skippedMeet) return bookedWithoutMeet(s);
  // While the stay is happening (Scenario 3), new messages follow the earlier conversation.
  if (booked && booking.stay) return [...visibleMessages(s, 'completed', true), ...booking.stay.messages];
  if (meet?.sitterId === s.id) return visibleMessages(s, meet.status, booked, meet.message, meet.slotId);
  // Opened outside the flow (e.g. from a demo link): show the full story.
  return conversationSeed(s);
}

/** Sitters Erin has a conversation with: the booked sitter first, then the meet-and-greet sitter. */
export function conversationSitters(meet: MeetGreet | null, booking: Booking): Sitter[] {
  const ids = [booking?.sitterId, meet?.sitterId].filter((id): id is string => !!id);
  return [...new Set(ids)].map(getSitter);
}

/** How many messages the sitter has sent so far in this chat. */
export const sitterMessageCount = (msgs: ChatMessage[]) => msgs.filter((m) => m.from === 'them').length;

/** True when the sitter has sent something Erin hasn't opened yet. */
export function hasUnread(s: Sitter, meet: MeetGreet | null, booking: Booking, seen: Record<string, number>) {
  return sitterMessageCount(messagesWith(s, meet, booking)) > (seen[s.id] ?? 0);
}

/** Number of conversations with unread sitter messages (the Messages tab badge). */
export const unreadCount = (meet: MeetGreet | null, booking: Booking, seen: Record<string, number>) =>
  conversationSitters(meet, booking).filter((s) => hasUnread(s, meet, booking, seen)).length;
