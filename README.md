# LEO Marriage Halls — *Timeless Celebrations. Treasured Beginnings.*

A luxury, culturally refined, frontend-only single-page marriage hall and celebration venue demonstration website built with **React 18**, **Vite 6**, **Tailwind CSS v4**, **AOS (Animate On Scroll)**, and **Lucide React**.

> **Demonstration Status:** All marriage halls, capacities, room counts, parking figures, rental fees, sample calendar days, celebration scenarios, hospitality team profiles, testimonials, and contact details are fictional examples created strictly for portfolio and client-presentation demonstration purposes.

---

## 1. Brand Identity & Creative Direction

- **Business Name:** LEO Marriage Halls
- **Tagline:** *Timeless Celebrations. Treasured Beginnings.*
- **Creative Direction:** *THE CELEBRATION PALACE — Heritage, Hospitality & Happily Ever After*
- **Target Market:** India, primarily Tamil Nadu (illustrative Coimbatore hub)
- **Official Brand Logo:** `public/assets/branding/logo.png` (exact unmodified official logo sourced from `https://www.legendaryone.in/logo.png`)
- **Mandatory Developer Attribution:** `Crafted By Legendary One` (`https://www.legendaryone.in/`) rendered at the absolute bottom of the footer via `src/components/DeveloperCredit.jsx` using `--legendary-one-gradient`.

---

## 2. Technology Stack

- **Framework:** React.js 18 + Vite 6 (JavaScript ES6+, no TypeScript)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`) + centralised CSS variables (`src/styles/globals.css`, `architectural-arches.css`, `ornamental-details.css`, `developer-credit.css`, `animations.css`)
- **Motion:** AOS (`aos`) configured globally with `duration: 850`, `easing: 'ease-out-cubic'`, `offset: 70`, `once: true`, `mirror: false`, and full `prefers-reduced-motion` support
- **Icons:** `lucide-react` (~1.5–1.6px stroke width)
- **Typography:** Playfair Display, Jost, Italiana, Noto Serif Tamil, Noto Sans Tamil (`display=swap`)
- **Hosting Config:** `vercel.json` (Vite static rewrite + `X-Robots-Tag: noindex, nofollow` + immutable asset caching)

---

## 3. Installation & Build Commands

```bash
npm install
npm run dev
npm run build
npm run preview
```

---

## 4. Centralised Configuration & Canonical Datasets

- **Brand Configuration:** `src/config/brand.js`
- **Theme Tokens & Typography:** `src/config/theme.js`
- **Canonical Marriage Halls (4 Venues):** `src/data/marriageHalls.js`
  - **The Grand Raj Mahal** — Indoor · 1,200 seated / 1,800 floating · 18,000 sq. ft. · 450 dining/sitting · Illustrative centralised A/C · 2 preparation rooms · ₹2,75,000 full-day
  - **The Lotus Mahal** — Indoor · 650 seated / 1,000 floating · 10,500 sq. ft. · 250 dining/sitting · Illustrative A/C · 2 preparation rooms · ₹1,65,000 full-day
  - **The Heritage Mandapam** — Indoor · 350 seated / 550 floating · 6,500 sq. ft. · 150 dining/sitting · Illustrative A/C · 2 preparation room concepts · ₹95,000 full-day
  - **The Garden Pavilion** — Outdoor · 150 seated / 250 floating · 12,000 sq. ft. event area · 100 dining/sitting · No A/C (open-air) · Shared preparation room · ₹75,000 full-day
- **Rental Packages (8 Packages):** `src/data/rentalPackages.js` (derived INR formatting via `Intl.NumberFormat('en-IN')` in `src/utils/formatPrice.js`)
- **Shared Complex Facilities:** `src/data/sharedVenueFacilities.js` (32 guest rooms: 18 Deluxe ₹2,499 + 10 Premium Family ₹3,999 + 4 Celebration Suite ₹5,499; 350 shared parking spaces)
- **Wedding Stages (12 Concepts):** `src/data/weddingStages.js`
- **Wedding Themes (8 Canonical Palettes):** `src/data/weddingThemes.js`
- **Venue Walkthrough Stops (12 Stops):** `src/data/walkthroughStops.js`
- **Venue Facilities (18 Items):** `src/data/venueFacilities.js`
- **Conceptual Hall Seating Layouts (6 SVG Diagrams):** `src/data/hallLayouts.js`
- **Celebration Portfolio (16 Concepts, 4 Featured):** `src/data/celebrationPortfolio.js`
- **Sample Availability Calendar (30 Fictional Days):** `src/data/sampleCalendar.js`
- **Wedding Day Schedules (4 Formats):** `src/data/weddingSchedules.js`
- **Hospitality Team (1 Director + 7 Coordinators):** `src/data/hospitalityTeam.js`
- **Wedding Venue Planning Journal (12 Original Articles):** `src/data/journalArticles.js`
- **Gallery (48 Items across 11 Categories):** `src/data/gallery.js`
- **Asset Manifest & Sources:** `src/data/assetManifest.js` & `ASSET_SOURCES.md`

---

## 5. Complete 41-Section Architecture

### Chapter I — Welcome to LEO Marriage Halls
1. Sticky Heritage Navigation & Mobile Drawer (`Header.jsx`, `MobileMenu.jsx`)
2. Signature Celebration Palace Hero (`Hero.jsx`)
3. Illustrative Venue Facilities Overview (`VenueHighlights.jsx`)
4. The LEO Celebration Collection + Detail Dialog (`MarriageHallCollection.jsx`, `VenueDetailDialog.jsx`)
5. Interactive Hall Comparison (`HallComparisonSection.jsx`)
6. The LEO Hospitality Story & 8 Values (`HospitalityStory.jsx`)

### Chapter II — Explore the Wedding Experience
7. Traditional Tamil Wedding Experience (`TraditionalTamilWeddings.jsx`)
8. Contemporary Wedding Receptions (`ContemporaryReceptions.jsx`)
9. Engagement & Pre-Wedding Celebrations (`EngagementCelebrations.jsx`)
10. Special Occasions & Family Celebrations (`FamilyCelebrations.jsx`)
11. The Ceremony Canvas — 12 Wedding Stage Collection (`WeddingStageCollection.jsx`)
12. The LEO Wedding Atelier — 8-Step Moodboard Studio (`InteractiveWeddingAtelier.jsx`)
13. Walk Through Your Celebration — 12-Stop Walkthrough (`VirtualVenueWalkthrough.jsx`)

### Chapter III — Comfort for Every Guest
14. Complete Venue Facilities Showcase (`VenueFacilities.jsx`)
15. Dining Hall & Banquet Experience (`DiningExperienceSection.jsx`)
16. Kitchen & Catering Information (`KitchenAndCatering.jsx`)
17. Bridal & Groom Preparation Rooms (`BridalAndGroomRooms.jsx`)
18. Guest Accommodation Collection (`GuestAccommodation.jsx`)
19. Parking & Transportation Information (`ParkingAndTransport.jsx`)
20. Accessibility & Senior Citizen Comfort (`AccessibilityAndComfort.jsx`)
21. Venue Technology & Supporting Facilities (`VenueTechnology.jsx`)
22. Explore the Space — 6 Conceptual SVG Hall Layouts (`ConceptualHallLayouts.jsx`)

### Chapter IV — Plan Your Celebration
23. Celebrations We Imagine — 16 Fictional Concepts (`WeddingPortfolio.jsx`)
24. Celebration Venue Rental Packages (`VenueRentalPackages.jsx`)
25. Your Venue Rental Preview (`RentalComparisonSection.jsx`)
26. Explore a Sample Celebration Calendar — 30 Days (`AvailabilityCalendarSection.jsx`)
27. Wedding Day Schedule Inspiration (`WeddingScheduleInspiration.jsx`)
28. Venue Decoration & External Vendor Information (`DecorationAndVendors.jsx`)
29. Venue Booking Process Preview — 7 Stages (`VenueBookingJourney.jsx`)
30. Venue Policies & Transparency — 12 Expandable Panels (`VenuePolicies.jsx`)
31. Meet the Venue Hospitality Team (`HospitalityTeam.jsx`)
32. Regional Wedding Venue Audience (`RegionalAudience.jsx`)

### Chapter V — Begin Your Next Chapter
33. Why Choose LEO Marriage Halls (`WhyChooseLEO.jsx`)
34. Wedding Venue Planning Journal (`WeddingJournal.jsx`)
35. Complete Architectural & Celebration Gallery + Lightbox (`VenueGallery.jsx`)
36. Fictional Family & Guest Perspectives (`FamilyPerspectives.jsx`)
37. Venue Visit & Wedding Enquiry Preview (`VenueEnquiry.jsx`)
38. Frequently Asked Questions (`FAQ.jsx`)
39. Final Wedding Celebration CTA (`FinalCTA.jsx`)
40. Contact & Venue Location Information (`Contact.jsx`)
41. Premium Heritage Footer & Developer Attribution (`Footer.jsx`, `DeveloperCredit.jsx`)

---

## 6. Data Protection, Disclaimers & Known Limitations

- **Zero Personal Data Collection:** `Full Name`, `Mobile Number`, `Email Address`, `Bride or Groom Name`, and `Additional Information` inputs inside `VenueEnquiry.jsx` are strictly `disabled` and `readOnly`. No actual wedding dates, family names, or payment data are accepted, persisted (`localStorage`/`sessionStorage` unused), or transmitted.
- **No Indexing:** `<meta name="robots" content="noindex, nofollow" />` in `index.html` and `X-Robots-Tag: noindex, nofollow` in `vercel.json`.
- **Known Limitations:**
  - No playable MP4 venue video footage is included; `VirtualVenueWalkthrough.jsx` explicitly informs visitors and provides the 12-stop photographic walkthrough.
  - Some manifest aliases reuse verified local architectural photographs across closely related editorial slots (documented in `ASSET_SOURCES.md`).
  - Live browser visual rendering and Lighthouse measurements were not run in this environment; production compilation (`npm run build`) and static runtime verification via Vite preview are documented in the handover.
#   M a r r i a g e - H a l l s  
 