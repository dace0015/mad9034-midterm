# PawConnect — Mid-term prototype

**MAD9034 – UX Design · Major project · Mid-term: Prototype**

PawConnect is a pet-care marketplace that connects pet owners with trusted local sitters — either the sitter hosts the pet, or the sitter comes to the owner's home. Based on interview research, it puts **care and safety before price**: verified sitters, a free meet-and-greet before every stay, and clear total prices up front.

This repository is a clickable, high-fidelity prototype built in React Native (Expo). It follows **Scenario 1** with the primary persona, **Erin Parker**. Building one scenario in depth as a coded prototype was approved by the professor (the secondary persona, Liam Carter, appears as one of the sitters).

---

## Persona and scenario

**Erin Parker**, 42, Ottawa (Glebe). Communications Coordinator. Lives with her partner and **Milo**, a 7-year-old rescue beagle mix who is anxious around unfamiliar people.

> "I need to know that whoever looks after my dog understands his needs and will keep me updated while I'm away."

**Scenario 1 — Finding overnight care.** Erin has a weekend trip (Fri Dec 11 – Sun Dec 13) and her usual relatives can't help. She needs an experienced overnight sitter who will follow Milo's routine.

| Task | Where it happens in the prototype |
|---|---|
| 1. Search for overnight care on her dates | Home → Care search |
| 2. Provide Milo's routine and anxiety needs | Care search (needs pre-filled from Milo's profile, editable) |
| 3. Narrow results by availability, location, experience | Search results filter chips |
| 4. Compare profiles, reviews and total prices | Search results → Sitter profile |
| 5. Contact a sitter and arrange a meet-and-greet | Meet-and-greet request |
| 6. Confirm Milo is comfortable and book | Meeting details → Review and pay → Booking confirmed |

---

## Flow to test

1. Wait for the **splash** and **loading** screens.
2. **Home:** under "What kind of care?", tap **Sitter hosts**.
3. **Care search:** see dates, area and Milo's needs (tap a chip to remove it, or add one). Tap **Dates** to pick different days in a calendar, or **Area** to search from another neighbourhood (Glebe, Erin's home, is the default). Prices and distances update everywhere. Tap **Show sitters**.
4. **Results:** toggle **Within 5 km** and **Anxious-dog experience** — the list updates. Tap **Sarah Mitchell**.
5. **Sitter profile:** scroll through experience, home, reviews and price breakdown. Tap **Request meet-and-greet**.
6. **Meet-and-greet:** pick a time, edit the message if you like, tap **Send request**. You land on the **Bookings** tab, where the request shows as *Requested*.
7. **Sarah replies:** about 4 seconds later she confirms (simulated). A **1** badge appears on the Bookings tab (and on Messages, since Sarah also sent a message; opening her chat clears it) and the card is highlighted: "New · Sarah confirmed your meet-and-greet". Tap the card to open **Meeting details**, read the "Before you go" tips, then tap **Tell us how it went** (this stands in for coming back after the visit).
8. **How did it go?:** choose **Comfortable**, optionally tap what you noticed (e.g. "Took treats"), tap **Save**, then **Continue to booking**. ("A bit unsure" and "Not a fit" show the other paths.)
9. **Review and pay:** see "Meet-and-greet done", your visit notes in the care plan, and the total ($142). Tap **Confirm booking**.
10. **Booking confirmed:** tap **View booking** (Bookings tab) or **Message Sarah** (conversation with a photo update).
11. **Profile → Style guide** shows the full design system. **Profile → Restart demo** resets the flow.

**Other care types:** on Home, the **Sitter comes to you** and **Daytime care** cards open the search with that type selected. Prices, stay length and booking details follow the choice. For example, daytime care with Sarah is $40/day × 3 days + $11 fee = **$131**, while Erin's overnight scenario is $65 × 2 nights + $12 fee = **$142**.

**Navigation:** the tab bar stays visible while browsing (Home, Care search, Results, Sitter search). From a sitter's profile onward, the booking flow covers it, Airbnb style, so the task has Erin's full attention. Tapping **Find care** again returns to Home.

**Booking without a meet-and-greet:** on any sitter profile, tap **Book now** instead. Review and pay shows a gentle note, "You haven't met … yet", recommending a free meet-and-greet first, with a link to request one. Erin can still confirm. The chat with that sitter then starts from the booking.

**Browsing sitters directly:** on Home, tap the **search bar** to find a sitter by name or neighbourhood (try "Westboro"), or scroll to **Sitters near Glebe** and tap a photo card. Until Erin picks dates, sitters show their nightly rate ("$65 / night") instead of a total. The profile's **Pick dates** button opens a "Care and dates" sheet: type of care (sitter hosts, sitter comes to you, daytime) plus an empty calendar; once she picks her days, the total and the booking buttons appear (with **Change** to adjust). Going through **What kind of care?** → **Show sitters** counts as choosing the dates shown there.

### Screens

1. Splash · 2. Loading · 3. Home (Find care) · 3b. Sitter search · 4. Care search · 5. Search results · 6. Sitter profile · 7. Meet-and-greet request · 8. Meeting details · 8b. How did it go? · 9. Review and pay · 10. Booking confirmed · 11. Bookings · 12. Messages (+ conversation) · 13. Profile · 14. Style guide

---

## How to run it

You need [Node.js](https://nodejs.org) and the **Expo Go** app on your phone (App Store / Google Play).

```bash
npm install
npx expo start
```

Scan the QR code with your phone's camera (iPhone) or the Expo Go app (Android). Your phone and computer must be on the same Wi-Fi.

---

## Design system (summary)

The full, live style guide is inside the app: **Profile → Style guide**. Tokens live in [`src/constants/theme.ts`](src/constants/theme.ts).

**Logo — "Paw pin":** a coral map pin holding an ivory paw print, with the wordmark "PawConnect" in Plus Jakarta Sans Bold. Compact version = the pin alone.

**Colors**

| Token | Hex | Use |
|---|---|---|
| Brand coral | `#E8604C` | Logo, splash, icons, large headings |
| Primary | `#C94A3A` | Primary buttons (white text 4.64:1), active tab, links |
| Primary pressed | `#B8432F` | Pressed state |
| Coral tint | `#FCE9E4` | Selected chips, badges (text `#9E3A2A`, 5.79:1) |
| Sage (secondary) | `#4A6B5D` | Secondary buttons, trust badges (white text 5.9:1) |
| Sage tint | `#E7EFEA` | Sage badge backgrounds |
| Ivory | `#FBF7F2` | App background |
| Surface | `#FFFFFF` | Cards, sheets, inputs |
| Charcoal | `#2B2522` | Primary text (14.2:1 on ivory) |
| Text secondary | `#6B635B` | Secondary text (5.5:1 on ivory) |
| Text tertiary | `#8A837B` | Placeholders, disabled only |
| Border | `#E8E1D9` | Hairlines, card borders |
| Success / Warning / Error | `#1A7F45` / `#B25E00` / `#D92D20` | Status (all ≥ 4.5:1 on white) |

**Typography:** Plus Jakarta Sans (headings) + Inter (body/UI). H1 32/38 Bold · H2 26/32 Bold · H3 22/28 SemiBold · H4 18/24 · H5 16/22 · H6 14/20 · Body 16/24 · Body small 14/20 · Label 14/20 Medium · Caption 12/16 · Button 16 SemiBold.

**Layout and grid:** mobile-first single column on a 4-pt spacing scale (4–40). 20 px screen padding; 2 or 3 equal columns with a 12 px gap for tiles and button pairs; 24–32 px between sections; 16 px padding inside cards; sticky bottom action bar above the safe area; 44×44 minimum touch targets. Radii: buttons 14, cards 16, inputs 12, chips pill, sheets 24.

**Components:** buttons (primary/secondary/outline/text; default, pressed, disabled — hover isn't used on touch screens, and on web it would use the pressed shade without the scale), inputs (default, focus, error), dropdown (closed, open, selected option), chips, badges, cards, bottom sheet, nav bar, tab bar. Icons: Ionicons outline (filled only for the active tab).

**Voice:** warm, calm, reassuring, plain. Sentence case.

---

## Project structure

```
src/
  app/              Screens (Expo Router — each file is a screen)
    (tabs)/         Find care · Bookings · Messages · Profile
      (home)/       Find care stack: Home, Care search, Results, Sitter search
    search.tsx, find-sitter.tsx, results.tsx, sitter/[id].tsx, meet/[id].tsx,
    meeting.tsx, meet-feedback.tsx, review.tsx, confirmed.tsx, chat/[id].tsx, style-guide.tsx
  components/       Reusable UI (Logo, Button, Chip, Card, Badge, SitterCard, ...)
  constants/theme.ts  Design tokens
  context/          App state (meet-and-greet and booking status)
  data/             Mock data (no backend)
```

---

## Screenshots

_Add screenshots of the key screens here._

---

## Photo credits

All photos are from [Unsplash](https://unsplash.com) under the Unsplash License.

| Used for | Photographer |
|---|---|
| Milo (beagle) | [Дарья Шкаруба](https://unsplash.com/photos/a-beagle-dog-sits-looking-directly-at-the-camera-X-CdDuLR4u8) |
| Sarah Mitchell | [Nicholas Brownlow](https://unsplash.com/photos/a-woman-kissing-her-dog-on-the-cheek-lx_KwA7hlLU) |
| Liam Carter | [Jordan Heinz](https://unsplash.com/photos/happy-man-embracing-his-small-dog-on-lush-green-grass-5H_OvTW8Hio) |
| Priya Nair | [Phước Sang](https://unsplash.com/photos/a-young-woman-smiling-while-sitting-indoors-near-a-window--fQ1hCVLCak) |
| Daniel Okafor | [Andre Patricio Romero Gutierrez](https://unsplash.com/photos/man-smiling-holding-a-black-dogs-paw-outdoors-obowzZ2Owu4) |
| Erin Parker | [Beatriz Cattel](https://unsplash.com/photos/a-smiling-woman-with-long-brown-hair--UQ85UBIfwo) |
| Living room | [Clay Banks](https://unsplash.com/photos/cozy-living-room-with-fireplace-and-sectional-sofa-F0XHA42sHkQ) |
| Backyard | [Josh Lemmon](https://unsplash.com/photos/backyard-with-wooden-fence-and-houses-McEj5yTaY4A) |
| Dog playing outdoors (daytime care) | [Ron Fung](https://unsplash.com/photos/dog-jumping-on-lawn-during-daytime-VQJXJ4IaU_o) |

People in the photos are stock models, not the personas. All names, reviews, prices and the payment card ("Visa ending 4242") are fictional.

---

## About how this was built

The research, personas, scenario, information architecture, brand and visual design decisions are my own (Assignments 1–5). The code was written with the help of **Claude Code**, an AI coding agent, which the course allows for the prototype ("built with your AI coding agent of choice"). I directed the design, reviewed each screen, and tested the flow on my phone.
