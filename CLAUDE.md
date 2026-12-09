# PawConnect — Project Brief for Claude Code

This file gives you (Claude Code) the full context for this project. Read it fully before doing anything. It was written together with the student in a planning chat; every design decision below is theirs and already approved.

## Who you're working with

- A UX design student (course MAD9034 – UX Design) who is **new to Claude and new to React Native**.
- **Deadline: Friday, December 4, 2026.** Speed matters, but quality and a working flow matter more.
- Keep explanations short and plain-language. Before each step, say in one or two sentences what you're about to do and why. After each screen, tell them exactly how to check it on their phone.
- Never assume they know terminal or Git commands — tell them what to run, or run it yourself and explain what happened.

## The assignment (Mid-Term: Prototype, 20% of final grade)

Course page: https://mad9034.vercel.app/deliverables/major-project/6-midterm-prototype/

The course explicitly allows the prototype to be "built with your AI coding agent of choice, delivered as a clickable prototype," and allows the style guide to live "in your coded prototype." The professor approved a React Native build as long as it represents **Scenario 1** with the primary persona, Erin.

Requirements this build must satisfy:

1. **Brand identity:** primary logo (+ compact version), splash screen and loading screen using the logo and theme, accessible contrast.
2. **Visual style definition (shown in-app on a Style Guide screen):** colors with hex values (primary, secondary, accent, neutrals, success/warning/error, interaction states), WCAG contrast; font pair with H1–H6, body, caption, label rules; UI styles for buttons (default, pressed, disabled), inputs, cards, modals, nav bar, tab bar, icon style, spacing/grid rules.
3. **High-fidelity screens:** splash, loading, home, one main feature flow (3–5+ screens) for Scenario 1, plus supporting screens.
4. **Guiding user flow:** exploring content, moving between sections, doing in-app actions, screens changing based on user choices, realistic task.
5. Consistent color, typography, spacing and components throughout.

Submission: a GitHub repo to the professor.

## Project background (from the student's research, Assignments 1–5)

**PawConnect** is a pet-care marketplace connecting pet owners with pet sitters — either the sitter hosts the pet, or the sitter comes to the owner's home. Based on interview themes, it **prioritizes care and safety over price**. Competitors (Rover, Pawshake, Bark, PetBacker, Trusted Housesitters) feel dated; PawConnect should feel **modern, "Apple modern"** — sleek but approachable, not luxurious. Inspiration: Airbnb, Swimply, Turo, ResortPass (white space, one confident brand color, soft rounded cards, big photos).

**Primary persona — Erin Parker:** 42, Ottawa, Communications Coordinator (full-time), lives with her partner and her dog **Milo, a 7-year-old rescue (beagle mix) who is anxious around unfamiliar people**. Comfortable with apps, reads reviews. Personality: caring, protective, cautious, conscientious.
- Quote: "I need to know that whoever looks after my dog understands his needs and will keep me updated while I'm away."
- Goals: safe personalized care that respects Milo's temperament and routine; freedom to travel/work; feel comfortable leaving him with someone.
- Frustrations: (1) stressful when trusted friends/family are unavailable, (2) hard to judge if an unfamiliar sitter can handle Milo's needs, (3) comparing caregivers is time-consuming when services, **pricing**, availability and expectations aren't presented consistently.

**Secondary persona — Liam Carter:** 34, Ottawa, freelance graphic designer and pet sitter (2 dogs of his own). Use him as one of the sitters in the data.

**Scenario 1 — Finding overnight care (THE flow to build):** Erin has a weekend trip; her usual relatives can't help. She needs an experienced overnight sitter who will follow Milo's routine.
Tasks: 1) search for overnight care on her dates, 2) provide Milo's routine and anxiety needs, 3) narrow results by availability, location and relevant experience, 4) compare sitter profiles, reviews and **total prices**, 5) contact a promising sitter and arrange a **meet-and-greet**, 6) confirm Milo is comfortable and complete the booking.
Resolution: after a positive meet-and-greet, Erin books a sitter who understands Milo's routine and knows the care plan and total cost before leaving.

**Information architecture (4 tabs):** Find care · Bookings · Messages · Profile. Meet-and-greets come before any stay is booked.

## Tech stack

- **Expo** (latest SDK) with **Expo Router** (file-based routing, tab layout), **TypeScript**.
- Fonts: `@expo-google-fonts/plus-jakarta-sans` and `@expo-google-fonts/inter` via `expo-font`.
- Icons: **Apple SF Symbols** via `expo-symbols`, through the shared `<Icon>` component (`src/components/Icon.tsx`), outline style (filled variant only for the active tab). *(Student decision, Dec 4: iPhone-first, so use Apple's Human Interface icons. Android falls back to matching Ionicons from `@expo/vector-icons`, since SF Symbols are licensed for Apple platforms only.)* The logo stays a custom SVG.
- SVG logo: `react-native-svg`.
- Splash: `expo-splash-screen` (native splash = coral background + logo), then an in-app animated loading screen.
- **No backend.** All data is mock data in local files. Keep app state (selected sitter, booking status, meet-and-greet status) in a simple React Context so the flow feels real (e.g. the new booking appears in the Bookings tab).
- **Light mode only.**
- The student tests with **Expo Go** on their phone (`npx expo start`, scan the QR code).
- Machine: macOS, Node, VS Code, Git installed, GitHub account exists.

If `create-expo-app` refuses to run because this folder isn't empty (it contains this CLAUDE.md), scaffold into a temporary subfolder and move the files up, keeping this CLAUDE.md.

## Brand

### Colors (all contrast-checked)

| Token | Hex | Use |
|---|---|---|
| `brandCoral` | `#E8604C` | Logo, splash background, illustrations, large headings, icons. **Not** for small text or white-text buttons (3.38:1 on white). |
| `primary` (button coral) | `#C94A3A` | Primary buttons with white text (4.64:1), active tab, links on white. |
| `primaryPressed` | `#B8432F` | Pressed state; links/coral text on ivory (5.07:1). |
| `coralTint` | `#FCE9E4` | Selected chips, new items. Text on it: `#9E3A2A` (5.79:1). |
| `sage` (secondary) | `#4A6B5D` | Trust/safety badges (e.g. "Verified"), good news, accents. **Never a button.** 5.9:1 on white. |
| `sageTint` | `#E7EFEA` | Sage badge backgrounds (text in `sage`). |
| `ivory` | `#FBF7F2` | App background. |
| `surface` | `#FFFFFF` | Cards, sheets, inputs. |
| `text` (charcoal) | `#2B2522` | Primary text (14.2:1 on ivory). |
| `textSecondary` | `#6B635B` | Secondary text (5.5:1 on ivory). |
| `textTertiary` | `#8A837B` | Placeholders, disabled text and icons only (not body text). |
| `border` | `#E8E1D9` | Hairlines, card borders, dividers. |
| `success` | `#1A7F45` | Confirmed states (5.0:1 on white). |
| `warning` | `#A65700` | Good to know, e.g. traits that need extra care (4.6:1 on `warningTint` `#FBEEDD`). Darkened slightly Dec 8 from `#B25E00` to pass AA on its tint. |
| `attention` | `#855600` | On `attentionTint` `#FFECB3` (5.4:1). **Stay updates only:** something was different today. |
| `error` | `#D92D20` | Errors (4.8:1 on white). |
| `disabledBg` | `#EDE7E0` | Disabled button background (text `textTertiary`). |

Interaction states: pressed = darker shade (`primaryPressed`) + slight scale (0.98); focus/selected = `coralTint` background with `primary` border.

### Typography

- **Headings:** Plus Jakarta Sans (SemiBold 600 / Bold 700), slightly negative letter-spacing on large sizes.
- **Body/UI:** Inter (Regular 400 / Medium 500 / SemiBold 600).
- Suggested scale: H1 32/38 Bold · H2 26/32 Bold · H3 22/28 SemiBold · H4 18/24 SemiBold · H5 16/22 SemiBold · H6 14/20 SemiBold (Jakarta) · Body 16/24 Inter Regular · Body small 14/20 · Label 14/20 Inter Medium · Caption 12/16 Inter Regular · Button 16 Inter SemiBold.

### Spacing, shape, layout

- 4-pt spacing scale: 4, 8, 12, 16, 20, 24, 32, 40. Screen side padding 20.
- Radii: buttons 14, cards 16, chips/pills 999, inputs 12, sheets/modals 24 (top corners).
- Cards: white surface, 1px `border`, very soft shadow (subtle, Apple-like — never heavy).
- Minimum touch target 44×44. Every icon-only button gets an `accessibilityLabel`.

### Logo — "Paw pin" (approved option 3)

A map pin shape in brand coral with an ivory paw print inside, followed by the wordmark "PawConnect" in Plus Jakarta Sans Bold, charcoal. Compact version = the pin alone (used for app icon, tab/header, small spots). On the splash screen: ivory pin + ivory wordmark on full `brandCoral` background.

Reference SVG (viewBox 0 0 52 52):

```svg
<path d="M26 47 C26 47 10 31 10 20 A16 16 0 0 1 42 20 C42 31 26 47 26 47 Z" fill="#E8604C"/>
<ellipse cx="26" cy="24" rx="5" ry="4.2" fill="#FBF7F2"/>
<circle cx="20" cy="18" r="2.2" fill="#FBF7F2"/>
<circle cx="24" cy="15" r="2.2" fill="#FBF7F2"/>
<circle cx="28" cy="15" r="2.2" fill="#FBF7F2"/>
<circle cx="32" cy="18" r="2.2" fill="#FBF7F2"/>
```

Build it as a reusable `<Logo variant="full|compact" color="coral|ivory" size={…} />` component. Also export a PNG app icon (pin on coral or ivory square) for `app.json`.

### Voice

Warm, calm, reassuring, plain. Sentence case. Short. E.g. "Find care for Milo", "Request meet-and-greet", "You're all set".

## Screens (approved list)

Tab bar (Find care · Bookings · Messages · Profile) appears on main screens; flow screens push on top with a back button. *(Student decision, Dec 3 — "Airbnb style": the tab bar also stays on the browsing screens inside Find care (Care search, Results, Sitter search). From the sitter profile onward, the booking flow covers the tab bar so Erin can focus.)*

1. **Splash** — full coral, ivory paw-pin logo + wordmark, tagline "Trusted care, matched to your pet." (student decision, Dec 9: was "close to home", but Erin can pick any sitter, not only nearby ones)
2. **Loading** — same theme, gentle animated loading indicator (e.g. pulsing pin), ~1.5s, then Home.
3. **Home (Find care tab)** — "Good evening, Erin" (time-based greeting), care-type cards (Sitter hosts · Sitter comes to you · Daytime care) as the only way into Care search, each preselecting its type, then Milo's card (photo, "Anxious around strangers"). *(Student decision, Dec 3: no "Where and when?" search card and no "Why PawConnect" row — Erin has already chosen PawConnect, and picking the care type comes first.)*
4. **Care search** — care type pre-selected **Overnight · sitter hosts**; dates (Fri Dec 11 – Sun Dec 13, 2026, 2 nights) — tap to change them in a calendar sheet; area (Glebe, Ottawa — Erin's home) — tap to pick another Ottawa neighbourhood, and sitter distances update; **Milo's needs pre-filled** from his profile as editable chips: Anxious around strangers · Needs a calm home · Walks 7am and 6pm · Dinner at 5:30pm · No other dogs preferred. "Show sitters" button. (Tasks 1 & 2)
5. **Search results** — filter chips (Available these dates ✓, Within 5 km, Anxious-dog experience) that actually filter the list; sort indicator; sitter cards with photo, name, neighbourhood + distance, rating + review count, an experience badge, and **total price for the stay** prominently ("$142 total · 2 nights"). (Tasks 3 & 4)
6. **Sitter profile** — large photo, name, verified badge (sage), rating, about, "Experience with anxious dogs" section, home details (fenced yard, no other pets, etc.), reviews (2–3), **price breakdown** (nightly × nights + service fee = total), sticky bottom bar with total + "Book now" (secondary) and "Request meet-and-greet" (primary). (Task 4)
7. **Meet-and-greet request** — pick one of 3 time slots, location (sitter's home), pre-written editable message about Milo, "Send request". (Task 5)
8. **Meeting details** — status: Requested → Confirmed (simulate with a short delay or tap) with date/time/place and a short read-only "Before you go" list of tips (student decision, Dec 3: reminders, not checkboxes); then a "How did it go?" step: "Milo felt comfortable" → reveals "Book this stay" button (matches "care fit agreed"). (Task 6)
9. **Review and pay** — sitter, dates, Milo's care plan summary, price breakdown, saved card ("Visa ending 4242", fake), cancellation note, "Confirm booking".
10. **Booking confirmed** — success state (success color + check), summary, buttons "View booking" (→ Bookings tab) and "Message Sarah" (→ conversation).
11. **Bookings tab** — upcoming: the new booking (from context) + the completed meet-and-greet; empty state if none.
12. **Messages tab** — conversation list; one conversation with the booked sitter with a few realistic messages (and a photo update placeholder is a nice touch).
13. **Profile tab** — Erin's info, "My pets" with Milo, settings rows (non-functional OK), and a row "Style guide" → screen 14.
14. **Style guide** — in-app design system: logo (full + compact), all colors with name + hex + usage, type scale H1–H6/body/caption/label rendered live, buttons (default / pressed / disabled, primary + secondary), input, chips, card, badge, modal/sheet example, tab bar note, icon style, spacing scale and radii.

**Student decisions, Dec 3:**
- Dates are customizable. Default trip is **Fri Dec 11 – Sun Dec 13, 2026** (the original "Fri Dec 12" was wrong: Dec 12, 2026 is a Saturday). Prices, stay length and labels follow the chosen dates everywhere.
- Area defaults to Erin's home (Glebe) and can be changed; distances and the "Within 5 km" filter follow the chosen area.
- "Book now" lets Erin skip the meet-and-greet. Review and pay then shows a gentle note ("You haven't met X yet… we recommend a free meet-and-greet first") with a link to request one; she can still book. The meet-first path stays the main Scenario 1 flow.
- Sitters reached from Home (search bar, "Sitters near Glebe") show a nightly rate and "Pick dates" until Erin picks dates; the sheet there also lets her choose the care type (student decision, Dec 3), and the calendar opens empty. "Show sitters" in Care search counts as accepting the dates shown.
- **No second pet.** Milo stays the only pet, so Erin and Milo remain at the heart of the scenario.
- "How did it go?" (Dec 4): only two answers, **Good fit** and **Not a fit** ("Was Sarah a good fit for Milo?"). No "A bit unsure" option and no "What did you notice?" chips.
- **Milo's profile** (Dec 4): a pet profile screen (from Home's Milo card, Profile → My pets, and Care search) with personality traits in three groups (Around people · Around other animals · At home), daily routine, "How to help him settle", and health. Erin can edit it; traits that need extra care plus walk/dinner times pre-fill Care search needs, and the first extra-care trait is Milo's badge. Name, breed, age and photo stay fixed.
- **Matching, compare, Not a fit, stay updates** (Dec 4):
  - Each sitter is checked against Milo's extra-care traits. Cards show "Fits all N of Milo's needs" or "Fits X of N · reason", profiles get a "How {sitter} fits Milo" section, and Results sort best match first.
  - Results let Erin pick 2–3 sitters to **Compare** side by side: total, fit, rating, distance, experience, other pets, home and replies.
  - "Not a fit" suggests the next best match and moves that sitter to the end of Results.
  - Bookings links to **Stay updates**. Before the stay it only says when updates start, with no sample posts (Dec 8). During the stay (Scenario 3) it shows a strip of days with today selected, and that day's posts.
- **Scenario 3 added (Dec 8, for Assignment 7 usability testing):** "Checking on Milo while away". Scenario 1 stays unchanged in the same build.
  - Profile → **Test setup** starts Scenario 1 or 3 in a known state (replaces "Restart demo"). Scenario 3 always starts with Sarah booked, on Saturday evening, day 2 of 3.
  - Story: Milo ate half his dinner → Erin asks → Sarah suggests a change in the chat → Erin approves → settled for the night. Data and replies are in `src/data/stay.ts`.
  - No ready-made questions or pre-written messages in Scenario 3: testers must notice the dinner update and write to Sarah in their own words (student decision, Dec 8). Unbuilt rows say "Coming soon".
- **Color meaning (Dec 8):** coral = you can tap it (solid = main action, outlined = another option); green (sage/success) = good news, never a button; amber = good to know (extra-care traits); yellow = something was different today, only in Stay updates, always with an icon or words. Tags that can't be tapped are never coral.
- **Dates follow today (Dec 8):** the trip is the first Fri–Sun at least 3 days away, meet-and-greet slots are tomorrow and the day after, and chat dates match (`src/data/trip.ts`). This replaces the fixed Dec 11–13 dates. Free cancellation runs until the day before the stay.
- Later pass (not yet): the meet-and-greet prep checklist should be defined by the user, not fixed.

Must-haves if time runs short: 1–10. Keep 11–14 simple but present.

## Mock data

- **Erin Parker** — signed in. Area: Glebe, Ottawa.
- **Milo** — 7-year-old rescue beagle mix; anxious around strangers; routine: walks 7am and 6pm, dinner 5:30pm, sleeps in his crate with a blanket; likes slow introductions and treats.
- **Sitters** (Ottawa neighbourhoods, prices in CAD, all available Dec 11–13 unless noted; distances below are from Glebe):
  1. **Sarah Mitchell** — Old Ottawa South, 1.8 km, 4.9 (62 reviews), $65/night, former vet tech, specializes in anxious and rescue dogs, fenced yard, no other pets. Total: $130 + $12 service fee = **$142**. *(The sitter Erin ends up booking.)*
  2. **Liam Carter** — Hintonburg, 3.6 km, 4.8 (41 reviews), $58/night, has 2 friendly dogs (so less ideal for Milo), dog trainer background. Total $116 + $11 = $127.
  3. **Priya Nair** — Westboro, 4.4 km, 4.9 (88 reviews), $72/night, quiet home, works from home. Total $144 + $13 = $157.
  4. **Daniel Okafor** — Alta Vista, 6.2 km, 4.7 (23 reviews), $55/night, no specific anxious-dog experience. Total $110 + $10 = $120. (Hidden by "Within 5 km" / "Anxious-dog experience" filters.)
- Meet-and-greets are free.
- Photos: free stock photos from **Unsplash** (people with dogs, a beagle for Milo, cozy homes). Use stable image URLs or download them into `assets/images/`. List photo credits in the README.

## How to work

1. Set up the project, theme (`constants/theme.ts`), fonts, and reusable components first (Button, Chip, Card, SitterCard, Badge, Logo, ScreenHeader, PriceBreakdown).
2. Then build screens **in flow order**, one at a time. After each screen: make sure it runs with no errors, tell the student what to tap to see it in Expo Go, and **commit to Git** with a clear message (e.g. "Add sitter profile screen").
3. Set up a GitHub repo early (once the project runs) and push regularly. If the GitHub CLI (`gh`) isn't installed or signed in, walk the student through creating an empty repo on github.com and connecting it.
4. Use theme tokens everywhere — never hard-code colors or font sizes in screens.
5. Make sure the full flow works end to end: Home → Care search → Results → Profile → Meet-and-greet → Meeting details → Review and pay → Confirmed → Bookings shows the booking.
6. Finish with a **README.md**: what PawConnect is, the persona and Scenario 1, the screen list and the flow to test, how to run it (`npm install`, `npx expo start`, Expo Go), the design system summary, screenshots (the student can add these), photo credits, and an honest note that it was built with the help of Claude Code (an AI coding agent, which the course allows).

Don't add features beyond this list without asking. If something is ambiguous, make a sensible choice, mention it in one line, and keep going.

## Expo template notes

Expo's own agent guidance (from the project template) is in AGENTS.md:

@AGENTS.md
