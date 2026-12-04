import { MeetStatus } from '@/context/AppContext';
import { ChatMessage, conversationSeed, Sitter } from './mock';

/**
 * Shows only the messages that have "happened" so far in the flow.
 * `sentText` replaces the first message with what Erin actually sent.
 */
export function visibleMessages(s: Sitter, status: MeetStatus | undefined, booked: boolean, sentText?: string): ChatMessage[] {
  const all = conversationSeed(s).map((m, i) => (i === 0 && sentText ? { ...m, text: sentText } : m));
  if (booked) return all;
  if (status === 'completed') return all.slice(0, 3);
  if (status === 'confirmed') return all.slice(0, 2);
  if (status === 'requested') return all.slice(0, 1);
  return [];
}
