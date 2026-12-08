import type { IconName } from '@/components/Icon';
import { ChatMessage, photos } from './mock';
import { defaultDates, longDayLabel } from './trip';

/**
 * Scenario 3: Erin checks on Milo while she's away.
 * It's Saturday evening, day 2 of 3 with Sarah. The day went well, but Milo left half his dinner.
 * Erin asks about it, approves a small change, and then sees he's settled for the night.
 */
export type CareChange = 'none' | 'offered' | 'approved' | 'declined';

export type Stay = {
  /** evening = about 6:50 pm, settled = about 9:35 pm. */
  phase: 'evening' | 'settled';
  careChange: CareChange;
  /** False while there are stay updates Erin hasn't opened. */
  seen: boolean;
  /** Messages sent during the stay. */
  messages: ChatMessage[];
  /** What Erin has sent since the sitter's last reply; null when there's nothing to answer. */
  waiting: string | null;
};

/** The small change Sarah suggests. No broth: Milo is allergic to chicken. */
export const careChangeItems = ['A splash of warm water on his food', 'A few of his own treats on top', 'Quiet company while he eats'];

const clock = (s: Stay) => (s.phase === 'evening' ? 'Sat 6:52 pm' : 'Sat 9:36 pm');

const add = (s: Stay, ...msgs: Omit<ChatMessage, 'id' | 'time'>[]): Stay => ({
  ...s,
  messages: [...s.messages, ...msgs.map((m, i) => ({ ...m, id: `stay${s.messages.length + i}`, time: clock(s) }))],
});

export const newStay = (): Stay => ({
  phase: 'evening',
  careChange: 'none',
  seen: false,
  waiting: null,
  messages: [
    {
      id: 'stay0',
      from: 'them',
      divider: longDayLabel(defaultDates.start),
      text: "Milo's here and already sniffing around. I'll post his walks, meals and bedtime in Stay updates, so you can enjoy your trip. Message me any time.",
      time: 'Fri 5:15 pm',
    },
  ],
});

export function sendToSitter(s: Stay, text: string): Stay {
  const firstToday = !s.messages.some((m) => m.from === 'me');
  return {
    ...add(s, { from: 'me', text, divider: firstToday ? 'Today' : undefined }),
    waiting: s.waiting ? `${s.waiting} ${text}` : text,
  };
}

export const acceptCareChange = (s: Stay): Stay =>
  s.careChange !== 'offered'
    ? s
    : add({ ...s, careChange: 'approved' }, { from: 'them', text: "Thanks, Erin. It's in his care plan for the rest of the stay. I'll offer him the rest of his dinner now." });

export const declineCareChange = (s: Stay): Stay =>
  s.careChange !== 'offered'
    ? s
    : add({ ...s, careChange: 'declined' }, { from: 'them', text: "No problem, I'll keep his dinner as usual. I'll leave his bowl out a little longer and let you know how he does." });

/** Bedtime: the good news arrives in the chat and in Stay updates. */
export function settleStay(s: Stay): Stay {
  if (s.phase === 'settled') return s;
  return add(
    { ...s, phase: 'settled', seen: false },
    { from: 'them', divider: 'Later that evening', text: 'Good news: Milo finished his dinner. He’s in his crate with his blanket, fast asleep. Enjoy your evening!' },
    { from: 'them', photo: photos.miloAsleep }
  );
}

const has = (text: string, words: RegExp) => words.test(text);

/**
 * The sitter's answer to whatever Erin typed. Testers write their own messages, so this looks for
 * the topic and always leads back to the one thing that needs a decision: dinner.
 */
export function replyTo(s: Stay): Stay {
  if (!s.waiting) return s;
  const t = s.waiting.toLowerCase().replace(/’/g, "'");
  const next: Stay = { ...s, waiting: null };
  const say = (text: string) => add(next, { from: 'them', text });
  const offer = (text: string) =>
    next.careChange === 'none'
      ? add({ ...next, careChange: 'offered' }, { from: 'them', text }, { from: 'them', careChange: true })
      : say(text);

  const isQuestion = t.includes('?');
  if (next.careChange === 'offered' && !isQuestion) {
    if (has(t, /^(yes|yeah|yep|yup|sure|ok|okay|please|sounds|go ahead|perfect|great|good|approved?|love|do it|let's|that (works|sounds|would be (great|good|nice|perfect|lovely)))\b/) || has(t, /\b(good idea|great idea|that's (fine|good|great|perfect)|works for me|happy with that|go for it)\b/))
      return acceptCareChange(next);
    if (has(t, /^(no|nope|nah|don't|not now)\b(?! (worries|problem))/) || has(t, /\b(rather not|rather you didn't|prefer not)\b/)) return declineCareChange(next);
  }

  const sick = has(t, /\b(sick|ill|vet|vomit\w*|threw up|throw\w*|diarrh\w*|poop\w*|pee\w*|pain|hurt|fever|emergency|drinking)\b/);
  const photo = has(t, /\b(photos?|pics?|pictures?|videos?|selfie|see him)\b/);
  const call = has(t, /\b(call|phone|facetime|ring)\b/);
  const idea = has(t, /\b(try|add|give|mix|water|treats?|hand.?feed|sit|warm|change|suggest\w*|help him)\b/);
  const food = has(t, /\b(eat\w*|ate|food|feed\w*|fed|finish\w*|supper|chicken|dinner|meals?|hungry|appetite|bowl|half|breakfast|kibble)\b/);
  const walk = has(t, /\b(walk\w*|outside|leash|park)\b/);
  const sleep = has(t, /\b(sle\w+|bed\w*|crate|blanket|night)\b/);
  const mood = has(t, /\b(how is|how's|hows|how are|doing|feeling|okay|ok|alright|anxious|nervous|stressed|scared|calm|settl\w*|comfortable|happy|miss\w*|worried)\b/);
  const thanks = has(t, /\b(thanks?|thank you|thx|great|perfect|awesome|lovely|appreciate)\b/);

  if (next.phase === 'settled') {
    if (photo) return add(next, { from: 'them', text: 'Here he is, out like a light.' }, { from: 'them', photo: photos.miloAsleep });
    if (thanks && !isQuestion) return say("Anytime! I'll post again after his 7 am walk. Sleep well.");
    return say("He's sound asleep and had a good day. I'm right here if he needs anything, and I'll post again after his 7 am walk.");
  }

  const open = next.careChange === 'none';
  const decided = next.careChange === 'approved' || next.careChange === 'declined';
  if (sick) return offer(`He seems well: no upset stomach, drinking normally and bright-eyed. If he skips breakfast too, I'll message you and call Dr. Haddad.${open ? ' For tonight, could I try this?' : ''}`);
  if (photo) {
    const shown = add(next, { from: 'them', text: "Of course! Here he is after his walk." }, { from: 'them', photo: photos.miloResting });
    return open && food
      ? add({ ...shown, careChange: 'offered' }, { from: 'them', text: 'He left half his dinner, but he seems relaxed. Could I try this?' }, { from: 'them', careChange: true })
      : shown;
  }
  if (call) return say("I have my hands full with Milo right now, so messages are quickest. He's safe and calm. What would you like to know?");
  if (next.careChange === 'offered' && (idea || food)) return say("He's relaxed, so I think he was just distracted. Are you happy for me to try the change above?");
  if (decided && (idea || food)) return say("He's sniffing at his bowl now. I'll let you know how he does, and I'll keep an eye on breakfast too.");
  if (idea) return offer('Happy to. He does like a little encouragement. I’d skip broth since he’s allergic to chicken, but how about this?');
  if (food) return offer("He's okay! A delivery came during dinner and the doorbell distracted him, so he left about half. He was relaxed again on his walk. Could I try this?");
  if (has(t, /\b(pick.?up|pick(ing)? him up|late|tomorrow)\b/)) return say("Pick-up is tomorrow at 4 pm. If you're running late, just message me. Milo can stay a little longer.");
  if (walk) return say('His walks were right on time, 7 am and 6 pm. We stuck to quiet streets and he sniffed every tree.');
  if (sleep) return say("He slept through last night in his crate with his blanket. Same plan tonight, around 9:30.");
  if (mood) return offer(`He's calm and resting beside me.${open ? ' The only thing that was different today was dinner: the doorbell distracted him and he left about half. Could I try this?' : ''}`);
  if (thanks) return say("Anytime! I'll post again at bedtime.");
  if (next.careChange === 'offered') return say('Got it. Are you happy for me to try the dinner change above?');
  return offer(`Thanks for checking in! Milo's calm and resting beside me.${open ? ' The one thing I noticed is that he left half his dinner. Could I try this?' : " I'll keep you posted here."}`);
}

export type StayUpdate = { time: string; icon: IconName; title: string; text: string; photo?: string; concern?: boolean };

/** What Sarah has posted so far, newest first. */
export function liveUpdates(s: Stay, day: 1 | 2): StayUpdate[] {
  if (day === 1) {
    return [
      { time: '9:30 pm', icon: 'moon-outline', title: 'Bedtime', text: 'In his crate with his blanket. He settled after about 15 minutes.', photo: photos.milo },
      { time: '6:00 pm', icon: 'walk-outline', title: 'Evening walk · 25 min', text: 'A slow, quiet loop so he could get used to the area.' },
      { time: '5:30 pm', icon: 'restaurant-outline', title: 'Dinner', text: 'Ate everything. Right on schedule.' },
      { time: '5:00 pm', icon: 'home-outline', title: 'Milo arrived', text: 'Sniffed every corner, then settled by the back door with his blanket.' },
    ];
  }
  const day2: StayUpdate[] = [
    { time: '6:40 pm', icon: 'walk-outline', title: 'Evening walk · 35 min', text: 'Quiet streets and lots of sniffing. Now he’s resting beside me.', photo: photos.miloResting },
    { time: '5:45 pm', icon: 'restaurant-outline', title: 'Dinner · ate about half', text: 'Served at 5:30. He wandered off partway through.', concern: s.phase === 'evening' },
    { time: '7:30 am', icon: 'walk-outline', title: 'Morning walk · 30 min', text: 'Slept through the night. Happy tail on the walk.' },
  ];
  if (s.phase === 'evening') return day2;
  return [
    { time: '9:30 pm', icon: 'moon-outline', title: 'Bedtime', text: 'In his crate with his blanket, fast asleep.', photo: photos.miloAsleep },
    {
      time: '7:10 pm',
      icon: 'restaurant-outline',
      title: 'Finished his dinner',
      text: s.careChange === 'approved' ? 'Warm water, a few treats and some quiet company did the trick.' : 'He went back to his bowl once the house was quiet.',
    },
    ...day2,
  ];
}

export type RoutineCheck = { icon: IconName; label: string; plan: string; actual: string; status: 'done' | 'check' | 'next' };

/** Milo's normal routine next to what actually happened today. */
export const routineToday = (s: Stay): RoutineCheck[] => {
  const settled = s.phase === 'settled';
  return [
    { icon: 'walk-outline', label: 'Morning walk', plan: '7 am', actual: 'On time', status: 'done' },
    { icon: 'restaurant-outline', label: 'Dinner', plan: '5:30 pm', actual: settled ? 'Finished' : 'Ate about half', status: settled ? 'done' : 'check' },
    { icon: 'walk-outline', label: 'Evening walk', plan: '6 pm', actual: 'On time', status: 'done' },
    { icon: 'bed-outline', label: 'Bedtime', plan: 'In his crate', actual: settled ? 'Asleep' : 'Around 9:30', status: settled ? 'done' : 'next' },
  ];
};

export const latestUpdate = (s: Stay) => liveUpdates(s, 2)[0];
