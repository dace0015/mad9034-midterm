import type { IconName } from '@/components/Icon';

import { AreaId, Dates, dayLabel, datesInfo, defaultDates, getArea, homeArea, monthDay, today, weekdayOf } from './trip';
// All prototype data lives here. No backend.

const unsplash = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const photos = {
  milo: unsplash('1776186677353-91f908217fdf'),
  miloResting: unsplash('1791097997489-7898f19f96bd'),
  miloAsleep: unsplash('1586917383423-c25e88ac05ce'),
  erin: unsplash('1770058428154-9eee8a6a1fbb', 400),
  sarah: unsplash('1632498301446-5f78baad40d0'),
  liam: unsplash('1782010963746-4b15960c0faf'),
  priya: unsplash('1773899337957-098246c21026'),
  daniel: unsplash('1776812565165-e64f32530d23'),
  livingRoom: unsplash('1777895868494-4e01af8487b6'),
  backyard: unsplash('1792628953846-c6101b841068'),
  daytime: unsplash('1514373941175-0a141072bbc8'),
};

export const photoCredits = [
  { subject: 'Milo (beagle)', photographer: 'Дарья Шкаруба', url: 'https://unsplash.com/photos/a-beagle-dog-sits-looking-directly-at-the-camera-X-CdDuLR4u8' },
  { subject: 'Milo resting (stay update)', photographer: 'Max Bvp', url: 'https://unsplash.com/photos/beagle-dog-on-cream-blanket-DWoh3hwDGq8' },
  { subject: 'Milo asleep (stay update)', photographer: 'Oliver', url: 'https://unsplash.com/photos/brown-and-white-short-coated-dog-lying-on-white-textile-tUE5JCPg0Co' },
  { subject: 'Sarah Mitchell', photographer: 'Nicholas Brownlow', url: 'https://unsplash.com/photos/a-woman-kissing-her-dog-on-the-cheek-lx_KwA7hlLU' },
  { subject: 'Liam Carter', photographer: 'Jordan Heinz', url: 'https://unsplash.com/photos/happy-man-embracing-his-small-dog-on-lush-green-grass-5H_OvTW8Hio' },
  { subject: 'Priya Nair', photographer: 'Phước Sang', url: 'https://unsplash.com/photos/a-young-woman-smiling-while-sitting-indoors-near-a-window--fQ1hCVLCak' },
  { subject: 'Daniel Okafor', photographer: 'Andre Patricio Romero Gutierrez', url: 'https://unsplash.com/photos/man-smiling-holding-a-black-dogs-paw-outdoors-obowzZ2Owu4' },
  { subject: 'Erin Parker', photographer: 'Beatriz Cattel', url: 'https://unsplash.com/photos/a-smiling-woman-with-long-brown-hair--UQ85UBIfwo' },
  { subject: 'Living room', photographer: 'Clay Banks', url: 'https://unsplash.com/photos/cozy-living-room-with-fireplace-and-sectional-sofa-F0XHA42sHkQ' },
  { subject: 'Backyard', photographer: 'Josh Lemmon', url: 'https://unsplash.com/photos/backyard-with-wooden-fence-and-houses-McEj5yTaY4A' },
  { subject: 'Dog playing outdoors', photographer: 'Ron Fung', url: 'https://unsplash.com/photos/dog-jumping-on-lawn-during-daytime-VQJXJ4IaU_o' },
];

export const user = {
  firstName: 'Erin',
  lastName: 'Parker',
  email: 'erin.parker@example.com',
  area: 'Glebe, Ottawa',
  memberSince: '2024',
  photo: photos.erin,
};

/** Milo's fixed details. What Erin can edit (traits, routine, notes, health) lives in PetCare below. */
export const pet = {
  name: 'Milo',
  breed: 'Beagle mix · rescue',
  age: '7 years',
  photo: photos.milo,
  sex: 'Male · neutered',
  weight: '11 kg',
  adopted: 'Adopted in 2021',
};

export type PetTrait = {
  id: string;
  label: string;
  /** Needs extra care: shown in warning colours and passed to sitters as a need. */
  care?: boolean;
};

export const traitGroups: { title: string; icon: IconName; traits: PetTrait[] }[] = [
  {
    title: 'Around people',
    icon: 'people-outline',
    traits: [
      { id: 'strangers', label: 'Anxious around strangers', care: true },
      { id: 'slowIntro', label: 'Needs slow introductions', care: true },
      { id: 'friendly', label: 'Friendly with everyone' },
      { id: 'kids', label: 'Good with kids' },
    ],
  },
  {
    title: 'Around other animals',
    icon: 'paw-outline',
    traits: [
      { id: 'noDogs', label: 'No other dogs preferred', care: true },
      { id: 'leash', label: 'Reactive on leash', care: true },
      { id: 'dogFriendly', label: 'Plays well with dogs' },
      { id: 'cats', label: 'Fine with cats' },
    ],
  },
  {
    title: 'At home',
    icon: 'home-outline',
    traits: [
      { id: 'calm', label: 'Needs a calm home', care: true },
      { id: 'separation', label: 'Separation anxiety', care: true },
      { id: 'noise', label: 'Scared of loud noises', care: true },
      { id: 'crate', label: 'Crate trained' },
      { id: 'house', label: 'House trained' },
      { id: 'alone', label: 'Fine alone for a few hours' },
    ],
  },
];

export type CareTraitId = 'strangers' | 'slowIntro' | 'noDogs' | 'leash' | 'calm' | 'separation' | 'noise';

const allTraits = traitGroups.flatMap((g) => g.traits);
export const getTrait = (id: string) => allTraits.find((t) => t.id === id);

/** The parts of Milo's profile Erin can edit. */
export type PetCare = {
  traits: string[];
  walks: string;
  dinner: string;
  sleep: string;
  likes: string;
  /** How a new person can help him settle in. */
  settle: string;
  vaccines: string;
  meds: string;
  allergies: string;
  vet: string;
};

export const defaultPetCare: PetCare = {
  traits: ['strangers', 'noDogs', 'calm', 'crate', 'house'],
  walks: '7am and 6pm',
  dinner: '5:30pm',
  sleep: 'In his crate with his blanket',
  likes: 'Slow introductions and treats',
  settle: 'Let him come to you. Sit low, skip eye contact and offer a treat. He usually relaxes after about 15 minutes.',
  vaccines: 'Up to date (May 2026)',
  meds: 'None',
  allergies: 'Chicken',
  vet: 'Dr. Amira Haddad · 613-555-0142',
};

/** Selected traits in display order (group order, then trait order). */
export const selectedTraits = (c: PetCare) => allTraits.filter((t) => c.traits.includes(t.id));

/** The trait shown as Milo's badge: his first trait that needs extra care. */
export const petHeadline = (c: PetCare) => selectedTraits(c).find((t) => t.care)?.label ?? null;

export const petRoutine = (c: PetCare): { icon: IconName; label: string; value: string }[] =>
  [
    { icon: 'walk-outline' as const, label: 'Walks', value: c.walks },
    { icon: 'restaurant-outline' as const, label: 'Dinner', value: c.dinner },
    { icon: 'bed-outline' as const, label: 'Sleep', value: c.sleep },
    { icon: 'heart-outline' as const, label: 'Likes', value: c.likes },
  ].filter((r) => r.value.trim());

/** Needs pre-filled in Care search: traits that need extra care, then the fixed times of his routine. */
export const needsFromPet = (c: PetCare) => [
  ...selectedTraits(c)
    .filter((t) => t.care)
    .map((t) => t.label),
  ...(c.walks.trim() ? [`Walks ${c.walks.trim()}`] : []),
  ...(c.dinner.trim() ? [`Dinner at ${c.dinner.trim()}`] : []),
];

export const defaultNeeds = needsFromPet(defaultPetCare);

export type MatchItem = { id: CareTraitId; label: string; ok: boolean; note: string };

/** How a sitter fits Milo: one row per selected trait that needs extra care. */
export function matchFor(s: Sitter, c: PetCare) {
  const items: MatchItem[] = selectedTraits(c)
    .filter((t) => t.care)
    .map((t) => {
      const f = s.fit[t.id as CareTraitId];
      return { id: t.id as CareTraitId, label: t.label, ok: f.ok, note: f.note };
    });
  const met = items.filter((i) => i.ok).length;
  return { items, met, total: items.length, all: met === items.length, gaps: items.filter((i) => !i.ok) };
}

/** Best match first: most of Milo's needs met, then rating, then distance. */
export const byMatch = (c: PetCare, distance: (s: Sitter) => number) => (a: Sitter, b: Sitter) =>
  matchFor(b, c).met - matchFor(a, c).met || b.rating - a.rating || distance(a) - distance(b);

export const suggestedNeeds = ['Sleeps in a crate', 'Slow introductions', 'Food motivated', 'Daily photo updates'];

export type CareTypeId = 'hosts' | 'comes' | 'day';

export const careTypes: { id: CareTypeId; label: string; title: string }[] = [
  { id: 'hosts', label: 'Overnight · sitter hosts', title: 'Find overnight care' },
  { id: 'comes', label: 'Overnight · sitter comes to you', title: 'Find in-home care' },
  { id: 'day', label: 'Daytime care', title: 'Find daytime care' },
];

export const getCareType = (id: CareTypeId) => careTypes.find((c) => c.id === id) ?? careTypes[0];

export type Review = { author: string; date: string; rating: number; text: string };

export type Sitter = {
  id: string;
  firstName: string;
  name: string;
  neighbourhood: string;
  /** Fictional street address, shared only once a meet-and-greet is confirmed. */
  street: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  nightly: number;
  serviceFee: number;
  dailyRate: number;
  dayFee: number;
  photo: string;
  available: boolean;
  anxiousDogExperience: boolean;
  experienceBadge: string;
  /** How this sitter handles each trait that needs extra care (see traitGroups). Drives the Milo match. */
  fit: Record<CareTraitId, { ok: boolean; note: string }>;
  headline: string;
  about: string;
  anxiousExperience: string[];
  home: { icon: IconName; label: string }[];
  homePhoto: string;
  responseTime: string;
  repeatClients: number;
  reviews: Review[];
};

export const sitters: Sitter[] = [
  {
    id: 'sarah',
    firstName: 'Sarah',
    name: 'Sarah Mitchell',
    neighbourhood: 'Old Ottawa South',
    street: '48 Sunnyside Ave',
    distanceKm: 1.8,
    rating: 4.9,
    reviewCount: 62,
    nightly: 65,
    serviceFee: 12,
    dailyRate: 40,
    dayFee: 11,
    photo: photos.sarah,
    available: true,
    anxiousDogExperience: true,
    experienceBadge: 'Anxious & rescue dogs',
    fit: {
      strangers: { ok: true, note: 'Specializes in anxious and rescue dogs' },
      slowIntro: { ok: true, note: 'Lets dogs come to her' },
      noDogs: { ok: true, note: 'No other pets' },
      leash: { ok: true, note: 'Quiet walking routes' },
      calm: { ok: true, note: 'Calm, quiet home' },
      separation: { ok: true, note: 'Works part-time from home' },
      noise: { ok: true, note: 'Quiet street' },
    },
    headline: 'Former vet tech · calm, quiet home',
    about:
      "I spent eight years as a vet tech, and most of my guests now are rescues who need a little extra patience. I keep a slow, predictable routine and send photo updates morning and night so you never have to wonder.",
    anxiousExperience: [
      'Specializes in anxious and rescue dogs',
      'Follows your routine to the minute — walks, meals, bedtime',
      'Slow introductions: lets your dog come to her',
      'Pet first aid and medication certified',
    ],
    home: [
      { icon: 'home-outline', label: 'House with fenced yard' },
      { icon: 'paw-outline', label: 'No other pets' },
      { icon: 'people-outline', label: 'No children at home' },
      { icon: 'volume-low-outline', label: 'Quiet street' },
    ],
    homePhoto: photos.backyard,
    responseTime: 'Usually replies within 1 hour',
    repeatClients: 18,
    reviews: [
      {
        author: 'Jenna R.',
        date: 'November 2026',
        rating: 5,
        text: "Our rescue is terrified of new people. Sarah sat on the floor and let him come to her — by the end of the meet-and-greet he was asleep on her feet.",
      },
      {
        author: 'Marc D.',
        date: 'October 2026',
        rating: 5,
        text: 'Photo updates every morning and night, walks exactly on schedule. Felt like leaving him with family.',
      },
      {
        author: 'Alicia T.',
        date: 'September 2026',
        rating: 5,
        text: 'Calm, kind and very organized. She even wrote down his dinner routine before we left.',
      },
    ],
  },
  {
    id: 'liam',
    firstName: 'Liam',
    name: 'Liam Carter',
    neighbourhood: 'Hintonburg',
    street: '112 Armstrong St',
    distanceKm: 3.6,
    rating: 4.8,
    reviewCount: 41,
    nightly: 58,
    serviceFee: 11,
    dailyRate: 35,
    dayFee: 10,
    photo: photos.liam,
    available: true,
    anxiousDogExperience: true,
    experienceBadge: 'Dog trainer',
    fit: {
      strangers: { ok: true, note: 'Trained with shy dogs' },
      slowIntro: { ok: true, note: 'Positive-reinforcement trainer' },
      noDogs: { ok: false, note: '2 dogs live here' },
      leash: { ok: true, note: 'Experienced with reactive dogs' },
      calm: { ok: false, note: 'Lively home with 2 dogs' },
      separation: { ok: true, note: 'Works from home' },
      noise: { ok: true, note: 'Quiet home' },
    },
    headline: 'Dog trainer · two friendly dogs at home',
    about:
      "I'm a freelance designer and certified dog trainer working from home. My two friendly dogs love company, so your pup will always have playmates and plenty of attention.",
    anxiousExperience: [
      'Certified positive-reinforcement trainer',
      'Experience with reactive and shy dogs',
      'Works from home — rarely leaves dogs alone',
    ],
    home: [
      { icon: 'home-outline', label: 'Townhouse with small yard' },
      { icon: 'paw-outline', label: '2 friendly dogs live here' },
      { icon: 'people-outline', label: 'No children at home' },
    ],
    homePhoto: photos.livingRoom,
    responseTime: 'Usually replies within 2 hours',
    repeatClients: 11,
    reviews: [
      {
        author: 'Tom B.',
        date: 'November 2026',
        rating: 5,
        text: 'Liam is a great trainer — our puppy came home with better manners!',
      },
      {
        author: 'Sana K.',
        date: 'August 2026',
        rating: 4,
        text: 'Great with dogs. Our shy girl took a day to settle in with his two dogs around.',
      },
    ],
  },
  {
    id: 'priya',
    firstName: 'Priya',
    name: 'Priya Nair',
    neighbourhood: 'Westboro',
    street: '305 Tweedsmuir Ave',
    distanceKm: 4.4,
    rating: 4.9,
    reviewCount: 88,
    nightly: 72,
    serviceFee: 13,
    dailyRate: 45,
    dayFee: 12,
    photo: photos.priya,
    available: true,
    anxiousDogExperience: true,
    experienceBadge: 'Quiet home',
    fit: {
      strangers: { ok: true, note: 'Has cared for nervous dogs' },
      slowIntro: { ok: true, note: 'Patient, slow introductions' },
      noDogs: { ok: true, note: 'No other pets' },
      leash: { ok: true, note: 'Quiet river trails' },
      calm: { ok: true, note: 'Quiet apartment' },
      separation: { ok: true, note: 'Home all day' },
      noise: { ok: false, note: 'Apartment building noise' },
    },
    headline: 'Works from home · quiet apartment',
    about:
      'I work from home as a translator, so there is always someone around. My apartment is calm and quiet, and I love long, slow walks along the river.',
    anxiousExperience: ['Has cared for several nervous dogs', 'Always home during the day', 'Calm, quiet environment'],
    home: [
      { icon: 'business-outline', label: 'Apartment, ground floor' },
      { icon: 'paw-outline', label: 'No other pets' },
      { icon: 'leaf-outline', label: 'Close to river trails' },
    ],
    homePhoto: photos.livingRoom,
    responseTime: 'Usually replies within 3 hours',
    repeatClients: 24,
    reviews: [
      {
        author: 'Owen P.',
        date: 'November 2026',
        rating: 5,
        text: 'Priya is wonderful. Very calm and our dog came back relaxed and happy.',
      },
      {
        author: 'Maya L.',
        date: 'October 2026',
        rating: 5,
        text: 'Lovely updates and great communication throughout the weekend.',
      },
    ],
  },
  {
    id: 'daniel',
    firstName: 'Daniel',
    name: 'Daniel Okafor',
    neighbourhood: 'Alta Vista',
    street: '27 Pleasant Park Rd',
    distanceKm: 6.2,
    rating: 4.7,
    reviewCount: 23,
    nightly: 55,
    serviceFee: 10,
    dailyRate: 32,
    dayFee: 9,
    photo: photos.daniel,
    available: true,
    anxiousDogExperience: false,
    experienceBadge: 'Active dogs',
    fit: {
      strangers: { ok: false, note: 'No anxious-dog experience yet' },
      slowIntro: { ok: false, note: 'No anxious-dog experience yet' },
      noDogs: { ok: true, note: 'No other pets' },
      leash: { ok: false, note: 'No reactive-dog experience' },
      calm: { ok: false, note: 'Busy, active home' },
      separation: { ok: false, note: 'Out during the day' },
      noise: { ok: true, note: 'Quiet street' },
    },
    headline: 'Big backyard · loves active dogs',
    about: 'Active, outdoorsy and always up for a long hike. Best for energetic dogs who love to play.',
    anxiousExperience: [],
    home: [
      { icon: 'home-outline', label: 'House with large yard' },
      { icon: 'paw-outline', label: 'No other pets' },
    ],
    homePhoto: photos.backyard,
    responseTime: 'Usually replies within a day',
    repeatClients: 5,
    reviews: [
      {
        author: 'Chris N.',
        date: 'September 2026',
        rating: 5,
        text: 'Our lab had the best time — lots of exercise and fun.',
      },
    ],
  },
];

export const getSitter = (id?: string) => sitters.find((s) => s.id === id) ?? sitters[0];

/** Length, schedule and location of the stay, for the chosen care type, dates and area. */
export const stayFor = (care: CareTypeId, s: Sitter, dates: Dates = defaultDates, areaId: AreaId = homeArea) => {
  const d = datesInfo(dates);
  if (care === 'day') {
    return {
      qty: d.days,
      unit: 'day',
      length: d.daysLabel,
      title: 'Daytime care',
      typeLabel: 'Daytime care',
      where: `At ${s.firstName}'s home in ${s.neighbourhood}`,
      placeLabel: `${s.firstName}'s home`,
      address: `${s.street}, ${s.neighbourhood}`,
      schedule: d.days === 1 ? 'Drop-off 8 am, pick-up 6 pm' : 'Drop-off 8 am, pick-up 6 pm each day',
    };
  }
  if (care === 'comes') {
    const place = areaId === homeArea ? `your home in ${getArea(areaId).name}, Ottawa` : `${getArea(areaId).name}, Ottawa`;
    return {
      qty: d.nights,
      unit: 'night',
      length: d.nightsLabel,
      title: 'Overnight stay at home',
      typeLabel: 'Sitter comes to you',
      where: `At ${place}`,
      placeLabel: areaId === homeArea ? 'Your home' : getArea(areaId).name,
      address: `${getArea(areaId).name}, Ottawa`,
      schedule: `${s.firstName} arrives ${d.startDay} 5 pm, leaves ${d.endDay} 4 pm`,
    };
  }
  return {
    qty: d.nights,
    unit: 'night',
    length: d.nightsLabel,
    title: 'Overnight stay',
    typeLabel: 'Sitter hosts',
    where: `At ${s.firstName}'s home in ${s.neighbourhood}`,
    placeLabel: `${s.firstName}'s home`,
    address: `${s.street}, ${s.neighbourhood}`,
    schedule: `Drop-off ${d.startDay} 5 pm, pick-up ${d.endDay} 4 pm`,
  };
};

/** Price for the stay: nightly or daily rate × length + service fee. */
export const priceFor = (s: Sitter, care: CareTypeId = 'hosts', dates: Dates = defaultDates) => {
  const day = care === 'day';
  const { qty, unit, length } = stayFor(care, s, dates);
  const rate = day ? s.dailyRate : s.nightly;
  const fee = day ? s.dayFee : s.serviceFee;
  const subtotal = rate * qty;
  return { rate, qty, unit, length, subtotal, fee, total: subtotal + fee };
};

export const meetSlots = [
  { id: 'a', date: today + 1, day: dayLabel(today + 1), time: '5:30 pm' },
  { id: 'b', date: today + 1, day: dayLabel(today + 1), time: '7:00 pm' },
  { id: 'c', date: today + 2, day: dayLabel(today + 2), time: '6:00 pm' },
];

const careRequest: Record<CareTypeId, string> = {
  hosts: 'overnight care',
  comes: 'an overnight sitter at our home',
  day: 'daytime care',
};

export const defaultMeetMessage = (sitterFirst: string, care: CareTypeId = 'hosts', dates: Dates = defaultDates) =>
  `Hi ${sitterFirst}! I'm Erin, and I'm looking for ${careRequest[care]} for my dog Milo, ${datesInfo(dates).shortDates.replace(' – ', '–')}. He's a 7-year-old rescue beagle mix who can be anxious around new people, so I'd love to meet first and let him warm up slowly. He walks at 7am and 6pm and has dinner at 5:30pm. Looking forward to meeting you!`;

export type ChatMessage = {
  id: string;
  from: 'me' | 'them';
  text?: string;
  photo?: string;
  time: string;
  /** Small centered label above the message, e.g. "Later that evening". */
  divider?: string;
  /** Shows the sitter's suggested care change, with buttons to approve it. */
  careChange?: boolean;
};

/** Erin writes today; the sitter's next message comes the evening of the meet-and-greet. */
export const conversationSeed = (s: Sitter, meetDay = meetSlots[0].date): ChatMessage[] => [
  { id: '1', from: 'me', text: defaultMeetMessage(s.firstName), time: `${weekdayOf(today)} 8:12 am` },
  {
    id: '2',
    from: 'them',
    text: `Hi Erin! Milo sounds lovely. I've had lots of shy rescues — we'll go at his pace. See you at the meet-and-greet!`,
    time: `${weekdayOf(today)} 8:40 am`,
  },
  { id: '3', from: 'them', text: 'It was so nice meeting Milo today. He warmed up quickly once the treats came out 🐾', time: `${weekdayOf(meetDay)} 8:05 pm` },
  { id: '4', from: 'me', text: "Thank you! He seemed really relaxed with you. I've just booked the stay.", time: `${weekdayOf(meetDay)} 8:45 pm` },
  { id: '5', from: 'them', text: "Wonderful! I'll send photo updates every morning and night. Here's his spot ready for the weekend:", time: `${weekdayOf(meetDay)} 8:50 pm` },
  { id: '6', from: 'them', photo: photos.livingRoom, time: `${weekdayOf(meetDay)} 8:51 pm` },
];

export const otherConversations = [
  { id: 'support', name: 'PawConnect support', preview: 'Welcome to PawConnect, Erin! Here are a few tips…', time: monthDay(today - 10), unread: false },
];
