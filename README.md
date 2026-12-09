# PawConnect prototype

**MAD9034 – UX Design · Major project · Mid-term: Prototype**

PawConnect is a pet-care marketplace that connects pet owners with trusted local sitters — either the sitter hosts the pet, or the sitter comes to the owner's home. Based on interview research, it puts **care and safety before price**: verified sitters, a free meet-and-greet before every stay, and clear total prices up front.

This repository is a clickable, high-fidelity prototype built in React Native (Expo). It follows **Scenario 1** and **Scenario 3** with the primary persona, **Erin Parker**. Scenario 1 was the mid-term; Scenario 3 was added for usability testing (Assignment 7). Building one scenario in depth as a coded prototype for the mid-term was approved by the professor (the secondary persona, Liam Carter, appears as one of the sitters).

---

## Persona and scenario

**Erin Parker**, 42, Ottawa (Glebe). Communications Coordinator. Lives with her partner and **Milo**, a 7-year-old rescue beagle mix who is anxious around unfamiliar people.

> "I need to know that whoever looks after my dog understands his needs and will keep me updated while I'm away."

**Scenario 1 — Finding overnight care.** Erin has a weekend trip (the upcoming Friday to Sunday; dates follow today's date) and her usual relatives can't help. She needs an experienced overnight sitter who will follow Milo's routine.

| Task | Where it happens in the prototype |
|---|---|
| 1. Search for overnight care on her dates | Home → Care search |
| 2. Provide Milo's routine and anxiety needs | Milo's profile (personality traits, routine, settling tips, health) → pre-fills his needs in Care search, editable per trip |
| 3. Narrow results by availability, location, experience | Search results filter chips, sorted by how well each sitter fits Milo's needs |
| 4. Compare profiles, reviews and total prices | Search results ("Fits all 3 of Milo's needs") → **Compare** 2–3 sitters side by side → Sitter profile ("How Sarah fits Milo") |
| 5. Contact a sitter and arrange a meet-and-greet | Meet-and-greet request |
| 6. Confirm Milo is comfortable and book | Meeting details → How did it go? (**Good fit**) → Review and pay → Booking confirmed |

**Resolution:** after a positive meet-and-greet, Erin books Sarah Mitchell, who knows Milo's routine. Before she leaves, she sees the care plan and the total cost ($65 × 2 nights + $12 service fee = **$142**). The booking then appears in the Bookings tab, and Sarah's chat in Messages.

**Scenario 3: Checking on Milo while away.** It's Saturday evening and Milo is staying with Sarah. Erin checks her phone between activities. She wants to know he's safe and comfortable without calling all the time.

| Task | Where it happens in the prototype |
|---|---|
| 1. Review Milo's active booking | Home ("Happening now" card) or Bookings |
| 2. Check the sitter's update and photos | Stay updates, newest first |
| 3. Confirm his routine is being followed | Stay updates → "Milo's routine today" |
| 4. Ask about anything unclear | Message Sarah, then type anything. Sarah replies (simulated). |
| 5. Clarify a change to his care | Sarah suggests a dinner change in the chat; Erin approves it and it shows in the care plan |

**Resolution:** Milo finishes his dinner and is settled for the night. Stay updates says "You're all caught up. Enjoy your evening."

**Scope:** this prototype covers Scenarios 1 and 3 with the primary persona. The secondary persona, Liam Carter, appears in the prototype as one of the sitters Erin compares.

---

## Running a usability test

In **Profile → Test setup**, tap **Start Scenario 1** or **Start Scenario 3** before handing over the phone. Each one clears the last session and opens Home in the same state every time. Scenario 3 always starts with Sarah booked, whatever happened in Scenario 1.

**Scenario 3 flow:** Home → **Milo is with Sarah** → check the routine (dinner: "Ate about half") → **Message Sarah** → type a question → **Approve**. About 9 seconds later the story skips to bedtime, with a photo.

Rows that aren't built (such as Notifications) say "Coming soon".

## Flow to test (Scenario 1)

1. Wait for the **splash** and **loading** screens.
2. **Home:** under "What kind of care?", tap **Sitter hosts**.
3. **Care search:** see dates, area and Milo's needs (tap a chip to remove it, or add one). Tap **Dates** to pick different days in a calendar, or **Area** to search from another neighbourhood (Glebe, Erin's home, is the default). Prices and distances update everywhere. Tap **Show sitters**.
4. **Results:** toggle **Within 5 km** and **Anxious-dog experience** — the list updates. Each card says how many of Milo's needs the sitter fits (Liam: "Fits 1 of 3 · 2 dogs live here"), and best matches come first, with a **Best fit for Milo** tag on the top sitter when they fit all his needs. Tap **+ Compare** on two or three sitters, then **Compare** to see total price, fit, rating, distance and home side by side. Go back and tap **Sarah Mitchell**.
5. **Sitter profile:** scroll through **How Sarah fits Milo** (each of his needs, checked against her home and experience), experience, home, reviews and price breakdown. Tap **Request meet-and-greet**.
6. **Meet-and-greet:** a line under Sarah's card reminds you of the care type and dates. Pick a time, edit the message if you like, tap **Send request**. You land on the **Bookings** tab, where the request shows as *Requested*.
7. **Sarah replies:** about 4 seconds later she confirms (simulated). A **1** badge appears on the Bookings tab (and on Messages, since Sarah also sent a message; opening her chat clears it) and the card is highlighted: "New · Sarah confirmed your meet-and-greet". Tap the card to open **Meeting details**, read the "Before you go" tips, then tap **Tell us how it went** (this stands in for coming back after the visit).
8. **How did it go?:** choose **Good fit**, tap **Save**, then **Continue to booking**. (Choosing **Not a fit** instead suggests the next best match for Milo, Priya, and moves Sarah to the end of the results.)
9. **Review and pay:** see "Meet-and-greet done", Milo's care plan (routine and needs), and the total ($142). Tap **Confirm booking**.
10. **Booking confirmed:** tap **View booking** (Bookings tab) or **Message Sarah** (conversation with a photo update).
11. **Bookings → Stay updates:** tells Erin when Sarah's updates start. The updates themselves appear during the stay (Scenario 3).
12. **Profile → Style guide** shows the full design system. **Profile → Test setup → Start Scenario 1** resets the flow.

**Milo's profile:** tap Milo's card on Home (or **Profile → My pets**, or **Pet** in Care search). It shows his personality traits grouped by *Around people*, *Around other animals* and *At home*, plus his daily routine, how to help him settle, and health details. Tap **Edit** to change them: traits marked with an alert icon need extra care (like "Anxious around strangers"). After **Save changes**, those traits and his walk and dinner times become the needs pre-filled in Care search, his first extra-care trait becomes the badge on his cards, and the care plan in Review and pay follows. Try adding **Needs slow introductions**, then open Care search.

**Sitters without anxious-dog experience:** open **Daniel Okafor** (turn off **Within 5 km** first). A note above the buttons says he hasn't cared for anxious dogs before and suggests a meet-and-greet. Erin can still book him.

## Changes after usability testing

Two people tested the app on Dec 8, 2026 (Assignment 7): a dog owner and a student. Three small changes came from what they did:

| What happened | Change |
|---|---|
| The tester without a dog chose the cheapest sitter, who has no anxious-dog experience, without reading the profile. | A **Best fit for Milo** tag on the top result, and a note on profiles of sitters without anxious-dog experience. |
| A tester wanted a reminder of the type of care on the meet-and-greet screen. | The meet-and-greet screen now shows the care type and dates. |
| A tester found getting to messages after booking confusing. | No change yet. To watch in the next tests. |

**Other care types:** on Home, the **Sitter comes to you** and **Daytime care** cards open the search with that type selected. Prices, stay length and booking details follow the choice. For example, daytime care with Sarah is $40/day × 3 days + $11 fee = **$131**, while Erin's overnight scenario is $65 × 2 nights + $12 fee = **$142**.

**Navigation:** the tab bar stays visible while browsing (Home, Care search, Results, Sitter search). From a sitter's profile onward, the booking flow covers it, Airbnb style, so the task has Erin's full attention. Tapping **Find care** again returns to Home.

**Booking without a meet-and-greet:** on any sitter profile, tap **Book now** instead. Review and pay shows a gentle note, "You haven't met … yet", recommending a free meet-and-greet first, with a link to request one. Erin can still confirm. The chat with that sitter then starts from the booking.

**Browsing sitters directly:** on Home, tap the **search bar** to find a sitter by name or neighbourhood (try "Westboro"), or scroll to **Sitters near Glebe** and tap a photo card. Until Erin picks dates, sitters show their nightly rate ("$65 / night") instead of a total. The profile's **Pick dates** button opens a "Care and dates" sheet: type of care (sitter hosts, sitter comes to you, daytime) plus an empty calendar; once she picks her days, the total and the booking buttons appear (with **Change** to adjust). Going through **What kind of care?** → **Show sitters** counts as choosing the dates shown there.

### Screens

1. Splash · 2. Loading · 3. Home (Find care) · 3b. Sitter search · 4. Care search · 5. Search results · 5b. Compare sitters · 6. Sitter profile · 7. Meet-and-greet request · 8. Meeting details · 8b. How did it go? (Not a fit → next best match) · 9. Review and pay · 10. Booking confirmed · 11. Bookings · 11b. Stay updates · 12. Messages (+ conversation) · 13. Profile · 13b. Milo's profile (view and edit) · 14. Style guide

---

## How this meets the assignment

| Requirement (Mid-term: Prototype) | Where to find it |
|---|---|
| Clickable high-fidelity prototype | This Expo app, built with an AI coding agent (allowed by the course) |
| Primary logo + compact version | Splash, Home header, app icon. Both versions are shown in **Profile → Style guide → Logo** |
| Splash and loading screens using the logo and theme | Splash (coral background, ivory paw pin, tagline) → loading screen (pulsing pin) |
| Colour palette with hex values and WCAG contrast | **Style guide → Colors**: primary, secondary, accent, neutrals, success/warning/error and interaction states, each with hex value and contrast ratio |
| Typography: font pair and H1–H6, body, caption, label rules | **Style guide → Typography** (Plus Jakarta Sans + Inter, rendered live) |
| UI styles: buttons, inputs, dropdowns, cards, modals, nav and tab bars, icons, spacing, grid | **Style guide → Buttons / Inputs / Layout and grid**. Buttons show default, pressed and disabled. Hover isn't used on touch screens. |
| Splash, Home, and a main feature flow (3–5+ screens) | Splash → Home → Care search → Results → Sitter profile → Meet-and-greet → Meeting details → How did it go? → Review and pay → Booking confirmed |
| Supporting screens | Bookings, Stay updates, Messages + chat, Profile, Milo's profile (view and edit), Sitter search, Compare sitters |
| Guiding user flow: explore content | Home care types, sitters near Glebe, sitter search, sitter profiles and reviews |
| Guiding user flow: move between sections | 4-tab bar (Find care · Bookings · Messages · Profile) plus pushed flow screens with a back button |
| Guiding user flow: in-app actions | Pick dates and area, edit needs, filter results, compare sitters, request a meet-and-greet, give feedback, book, message, edit Milo's profile |
| Guiding user flow: screens change with choices | Filters change the results. Dates and area change prices and distances. Milo's needs decide which sitters come first and how each one fits. Good fit leads to booking; Not a fit suggests the next best match. Book now (without meeting) shows a reminder. Milo's profile changes the needs in Care search. |
| Guiding user flow: realistic task | Scenario 1, end to end (see above) |
| Consistent colour, type, spacing, components | All screens use shared tokens ([`theme.ts`](src/constants/theme.ts)) and shared components |

---

## How to run it

You need [Node.js](https://nodejs.org) and the **Expo Go** app on your phone (App Store / Google Play).

```bash
npm install
npx expo start
```

Scan the QR code with your phone's camera (iPhone) or the Expo Go app (Android). Your phone and computer must be on the same Wi-Fi.

**Can't run it?** The [Screenshots](#screenshots) section below walks through both scenarios, screen by screen, in order.

**Tip:** the prototype has no backend, so app state resets when the app restarts. To replay the flow, use **Profile → Test setup**.

---

## Design system (summary)

The full, live style guide is inside the app: **Profile → Style guide**. Tokens live in [`src/constants/theme.ts`](src/constants/theme.ts).

**Logo — "Paw pin":** a coral map pin holding an ivory paw print, with the wordmark "PawConnect" in Plus Jakarta Sans Bold. Compact version = the pin alone.

**Colors**

| Token | Hex | Use |
|---|---|---|
| Brand coral | `#E8604C` | Logo, splash, icons, large headings |
| Primary | `#C94A3A` | Buttons (white text 4.64:1), active tab, links: anything you tap |
| Primary pressed | `#B8432F` | Pressed state |
| Coral tint | `#FCE9E4` | Selected chips, new items (text `#9E3A2A`, 5.79:1) |
| Sage (secondary) | `#4A6B5D` | Trust and good news, never a button (5.9:1 on white) |
| Sage tint | `#E7EFEA` | Sage badge backgrounds |
| Ivory | `#FBF7F2` | App background |
| Surface | `#FFFFFF` | Cards, sheets, inputs |
| Charcoal | `#2B2522` | Primary text (14.2:1 on ivory) |
| Text secondary | `#6B635B` | Secondary text (5.5:1 on ivory) |
| Text tertiary | `#8A837B` | Placeholders, disabled only |
| Border | `#E8E1D9` | Hairlines, card borders |
| Success / Warning / Error | `#1A7F45` / `#A65700` / `#D92D20` | Status (all ≥ 4.5:1 on white) |
| Attention | `#855600` on `#FFECB3` | Stay updates only: something was different today (5.4:1) |

**Typography:** Plus Jakarta Sans (headings) + Inter (body/UI). H1 32/38 Bold · H2 26/32 Bold · H3 22/28 SemiBold · H4 18/24 · H5 16/22 · H6 14/20 · Body 16/24 · Body small 14/20 · Label 14/20 Medium · Caption 12/16 · Button 16 SemiBold.

**Layout and grid:** mobile-first single column on a 4-pt spacing scale (4–40). 20 px screen padding; 2 or 3 equal columns with a 12 px gap for tiles and button pairs; 24–32 px between sections; 16 px padding inside cards; sticky bottom action bar above the safe area; 44×44 minimum touch targets. Radii: buttons 14, cards 16, inputs 12, chips pill, sheets 24.

**Components:** buttons (primary = solid coral, secondary = coral outline, text; default, pressed, disabled — hover isn't used on touch screens, and on web it would use the pressed shade without the scale), inputs (default, focus, error), dropdown (closed, open, selected option), chips, badges, cards, bottom sheet, toast (confirmation after saving), nav bar, tab bar. Icons: Apple's SF Symbols from the Human Interface Guidelines (via `expo-symbols`), outline style with the filled variant only for the active tab. PawConnect is designed iPhone-first; on Android the same icons fall back to matching Ionicons, because SF Symbols are licensed for Apple platforms only.

**Voice:** warm, calm, reassuring, plain. Sentence case.

---

## Project structure

```
src/
  app/              Screens (Expo Router — each file is a screen)
    (tabs)/         Find care · Bookings · Messages · Profile
      (home)/       Find care stack: Home, Care search, Results, Compare, Sitter search
    search.tsx, find-sitter.tsx, results.tsx, sitter/[id].tsx, meet/[id].tsx,
    meeting.tsx, meet-feedback.tsx, review.tsx, confirmed.tsx, chat/[id].tsx,
    pet.tsx (Milo's profile), stay.tsx (stay updates), style-guide.tsx
  components/       Reusable UI (Logo, Button, Chip, Card, Badge, SitterCard, ...)
  constants/theme.ts  Design tokens
  context/          App state (dates, area, Milo's profile and needs, meet-and-greet and booking status)
  data/             Mock data (no backend)
  hooks/, utils/    Small shared helpers
assets/
  screenshots/      README screenshots
```

---

## Screenshots

Taken in the iOS Simulator (iPhone 17) following each scenario from a fresh start.

### Brand and home

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/01-splash.png" width="220" alt="Splash"><br><sub>Splash</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/02-loading.png" width="220" alt="Loading"><br><sub>Loading</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/03-home.png" width="220" alt="Home"><br><sub>Home</sub></td>
  </tr>
</table>

### Scenario 1: find and compare (tasks 1–4)

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/04-care-search.png" width="220" alt="Care search"><br><sub>Care search</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/05-results.png" width="220" alt="Results (Within 5 km on)"><br><sub>Results (Within 5 km on)</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/06-sitter-profile.png" width="220" alt="Sitter profile"><br><sub>Sitter profile</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/30-compare.png" width="220" alt="Compare sitters"><br><sub>Compare sitters</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/31-sitter-fit.png" width="220" alt="How Sarah fits Milo"><br><sub>How Sarah fits Milo</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/07-profile-price.png" width="220" alt="Price for the stay"><br><sub>Price for the stay</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/41-low-fit-note.png" width="220" alt="Note on a sitter without anxious-dog experience"><br><sub>Note on a sitter without anxious-dog experience</sub></td>
    <td></td>
    <td></td>
  </tr>
</table>

### Scenario 1: meet-and-greet (task 5)

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/08-meet-request.png" width="220" alt="Meet-and-greet request"><br><sub>Meet-and-greet request</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/09-sarah-confirmed.png" width="220" alt="Sarah confirms"><br><sub>Sarah confirms</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/10-meeting-details.png" width="220" alt="Meeting details"><br><sub>Meeting details</sub></td>
  </tr>
</table>

### Scenario 1: confirm comfort and book (task 6)

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/11-how-did-it-go.png" width="220" alt="How did it go?"><br><sub>How did it go?</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/12-great-match.png" width="220" alt="Great match"><br><sub>Great match</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/13-review-and-pay.png" width="220" alt="Review and pay"><br><sub>Review and pay</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/14-review-price-payment.png" width="220" alt="Price and payment"><br><sub>Price and payment</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/15-booking-confirmed.png" width="220" alt="Booking confirmed"><br><sub>Booking confirmed</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/32-not-a-fit.png" width="220" alt="Not a fit: next best match"><br><sub>Other path: Not a fit → next best match</sub></td>
  </tr>
</table>

### Scenario 3: checking on Milo while away

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/34-home-stay.png" width="220" alt="Home during the stay"><br><sub>Home during the stay</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/35-bookings-stay.png" width="220" alt="Booking happening now"><br><sub>Booking happening now</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/36-stay-live.png" width="220" alt="Live stay updates"><br><sub>Live stay updates</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/37-chat-care-change.png" width="220" alt="Sarah answers and suggests a change"><br><sub>Sarah answers and suggests a change</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/38-stay-settled.png" width="220" alt="Settled for the night"><br><sub>Settled for the night</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/39-test-setup.png" width="220" alt="Test setup in Profile"><br><sub>Test setup in Profile</sub></td>
  </tr>
</table>

### Tabs

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/16-bookings.png" width="220" alt="Bookings"><br><sub>Bookings</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/33-stay-updates.png" width="220" alt="Stay updates before the stay"><br><sub>Stay updates, before the stay</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/17-messages.png" width="220" alt="Messages"><br><sub>Messages</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/18-chat.png" width="220" alt="Chat with Sarah"><br><sub>Chat with Sarah</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/19-profile.png" width="220" alt="Profile"><br><sub>Profile</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/27-pet-profile.png" width="220" alt="Milo's profile"><br><sub>Milo's profile</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/28-pet-routine.png" width="220" alt="Routine, settling tips and health"><br><sub>Routine, settling tips and health</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/29-pet-edit.png" width="220" alt="Editing Milo's personality"><br><sub>Editing Milo's personality</sub></td>
  </tr>
</table>

### Style guide (in the app: Profile → Style guide)

<table>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/20-style-guide-logo.png" width="220" alt="Logo"><br><sub>Logo</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/21-style-guide-colors.png" width="220" alt="Colors"><br><sub>Colors</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/22-style-guide-type.png" width="220" alt="Typography"><br><sub>Typography</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/23-style-guide-buttons.png" width="220" alt="Buttons"><br><sub>Buttons</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/24-style-guide-inputs.png" width="220" alt="Inputs, dropdown, chips"><br><sub>Inputs, dropdown, chips</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/25-style-guide-layout.png" width="220" alt="Layout and grid"><br><sub>Layout and grid</sub></td>
  </tr>
  <tr>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/26-style-guide-icons.png" width="220" alt="Navigation and SF Symbols icons"><br><sub>Navigation and icons (SF Symbols)</sub></td>
    <td align="center" valign="top" width="33%"><img src="assets/screenshots/40-style-guide-color-meaning.png" width="220" alt="What the colors mean"><br><sub>What the colors mean</sub></td>
  </tr>
</table>

---

## Photo credits

All photos are from [Unsplash](https://unsplash.com) under the Unsplash License.

| Used for | Photographer |
|---|---|
| Milo (beagle) | [Дарья Шкаруба](https://unsplash.com/photos/a-beagle-dog-sits-looking-directly-at-the-camera-X-CdDuLR4u8) |
| Milo resting (stay update) | [Max Bvp](https://unsplash.com/photos/beagle-dog-on-cream-blanket-DWoh3hwDGq8) |
| Milo asleep (stay update) | [Oliver](https://unsplash.com/photos/brown-and-white-short-coated-dog-lying-on-white-textile-tUE5JCPg0Co) |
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
