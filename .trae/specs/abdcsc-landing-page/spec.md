# Spec: ANAMBRA BEST DIGITAL STUDENT CHALLENGE (ABDSC) Landing Page

## Problem
Anambra State needs a premium, production-ready responsive landing page that introduces the Anambra Best Digital Student Challenge (ABDSC) as a statewide digital talent development programme for secondary school students. The page must be built as real React components (not a single image) and strictly replicate the provided visual reference: layout, hierarchy, spacing, proportions, colours, and overall appearance.

## Users
- Secondary school administrators and principals (register schools)
- Students and parents (learn about tracks and opportunities)
- Partners, sponsors, and government stakeholders (engage with programme)
- General public and press (overview of programme impact)

## Goals
- Deliver a premium, credible, education/technology landing page for ABDSC.
- Faithfully reproduce the attached image as modular React components with exact visual structure, section order, copy, stats, and CTA hierarchy.
- Ensure responsive behaviour across desktop, tablet, and mobile without horizontal overflow.
- Provide production-ready, scalable, reusable Next.js + TypeScript + Material UI components with icons, animations, hover effects, and smooth scrolling.

## Non-Goals
- No backend, forms, authentication, or CMS integration (static landing only).
- No logo redesign; use an inline ABDSC wordmark/emblem placeholder.
- No invented sponsors, statistics, or achievements beyond what is specified.
- No Lorem Ipsum; all copy is real programme text.
- No Tailwind; styling via MUI theme + sx + CSS modules only.

## Functional Requirements (FR)

### FR1. Project scaffolding
- FR1.1 Next.js (App Router) + TypeScript + Material UI (MUI v5) project initialised.
- FR1.2 Custom MUI `createTheme` with Inter font and palette tokens (`#062B55`, `#03264A`, `#0B5CAD`, `#F7C62F`, `#12B8E8`, `#FFFFFF`, `#F4F8FC`).
- FR1.3 Lucide icons used where appropriate; MUI icons otherwise.
- FR1.4 `_app.tsx` / root layout with `<ThemeProvider>`, `<CssBaseline>`, Inter font import, and smooth scroll behaviour.

### FR2. Header
- FR2.1 Left: ABDSC logo + full title “Anambra Best Digital Student Challenge”.
- FR2.2 Desktop nav items (left/top aligned): Home, About, How It Works, Digital Tracks, Timeline, Partners, FAQ.
- FR2.3 Right CTA: gold pill/rounded button “Register Your School →”.
- FR2.4 Mobile: hamburger icon → MUI `Drawer` with same nav items and CTA.
- FR2.5 Nav links jump to in-page section anchors with smooth scrolling.
- FR2.6 Header sticky on scroll with subtle backdrop/background transition.

### FR3. Hero Section
- FR3.1 Dark navy gradient background (deep navy to darker).
- FR3.2 Layout: text left, image right (Nigerian secondary-school students using laptops).
- FR3.3 Eyebrow: “ANAMBRA BEST DIGITAL STUDENT CHALLENGE”.
- FR3.4 Headline: “Discover the Digital Talent That Will Shape Anambra’s Future.”
- FR3.5 Body: “A statewide digital talent discovery and development programme for secondary school students in Anambra State. Learn. Build. Compete. Get Certified. Be Empowered.”
- FR3.6 CTAs: primary gold “Register Your School →” + secondary outlined “Explore the Programme”.
- FR3.7 Four indicators row with icons: Secondary Schools, Digital Skills, 6–7 Month Training, Talent Empowerment.
- FR3.8 Image: realistic Nigerian secondary school students photography.

### FR4. Impact section (ordered 1)
- FR4.1 Title: “Our Impact at a Glance”.
- FR4.2 Five stat cards: 300+ Schools, 5+ Students Per School, 6–7 Months Intensive Training, 6+ Digital Career Tracks, 100% Certification & Empowerment.
- FR4.3 16px rounded cards, icons, subtle borders/shadows.

### FR5. About section (ordered 2)
- FR5.1 Title: “More Than a Competition. It’s a Talent Development Pipeline.”
- FR5.2 Body describing ABDSC mission.
- FR5.3 CTA button “Learn More About Us →”.
- FR5.4 Right side: image of Nigerian student using tablet + decorative overlay text “Real Skills Real Projects Real Opportunities”.

### FR6. How It Works section (ordered 3)
- FR6.1 Title: “A Simple 6-Step Journey”.
- FR6.2 Six numbered cards in a connected timeline flow:
  1. School Registration
  2. Student Selection
  3. Digital Assessment
  4. Intensive Training
  5. Final Examination
  6. Empowerment & Fellowship
- FR6.3 Each card has icon, number, and short description.
- FR6.4 Visual connectors (lines/arrows) between steps on desktop; vertical flow on mobile.

### FR7. Digital Career Tracks section (ordered 4)
- FR7.1 Dark navy section background.
- FR7.2 Title: “Find Your Path. Build Your Future.”
- FR7.3 Subtitle explaining tracks.
- FR7.4 CTA button gold “Explore All Tracks →”.
- FR7.5 Eight track cards with icon, title, subtitle:
  1. Software Development (Web, mobile, APIs, full-stack)
  2. AI & Emerging Technology (AI, machine learning, prompt engineering)
  3. UI/UX Design (Design thinking, Figma, product design)
  4. Cybersecurity (Security, networking, digital safety)
  5. Digital Marketing (Social media, SEO, branding)
  6. Data & Analytics (Data analysis, visualization, statistics)
  7. Graphics & Creative Design (Photoshop, Illustrator, Canva, visual communication)
  8. Entrepreneurship (Business, e-commerce, financial literacy)

### FR8. Digital Skills Academy section (ordered 5)
- FR8.1 Title: “DIGITAL SKILLS ACADEMY”.
- FR8.2 Subtitle: structured learning pathway across career tracks.
- FR8.3 Grid of 8 track teaser cards (mirrors Section 4 but lighter card style).

### FR9. 7-Month Roadmap section (ordered 6)
- FR9.1 Title: “THE 6–7 MONTH DIGITAL ACADEMY”.
- FR9.2 Subtitle: structured learning journey for real-world impact.
- FR9.3 CTA “View Full Curriculum →”.
- FR9.4 7 connected roadmap months: Foundation, Skill Development, Intermediate, Advanced Skills, Real-World Projects, Capstone Project, Final Assessment.

### FR10. Challenge section (ordered 7)
- FR10.1 Title: “Knowledge. Projects. Real Impact.”
- FR10.2 Body on assessments + final exam + empowerment.
- FR10.3 Qualification Criteria card:
  - Minimum 70% overall score
  - At least 60% in the final examination
  - Complete capstone project
  - Meet attendance requirement
  - Demonstrate practical competence
- FR10.4 What Qualifying Students Receive card (parallel info panel).

### FR11. Talent Pipeline section (ordered 8)
- FR11.1 Title: “FROM STUDENT TO DIGITAL TALENT — A clear path from potential to opportunity.”
- FR11.2 5-step pipeline with icons: Student (Registration) → Trainee (Training) → Certified Student (Examination) → Digital Talent (Empowerment) → Digital Fellow (Long-term Opportunities).
- FR11.3 Connected visual flow; mobile-friendly vertical stack.

### FR12. Digital Student Community section (ordered 9)
- FR12.1 Title: “Anambra Digital Student Community”
- FR12.2 Subtitle: Learn. Connect. Build. Grow.
- FR12.3 Body describing dedicated online platform.
- FR12.4 CTA “Join the Community →”.
- FR12.5 Dashboard mockup panel (card-based UI) on the right.

### FR13. Audience Cards section (ordered 10)
- FR13.1 Three cards: For Schools / For Students / For Partners & Sponsors.
- FR13.2 Each card: icon, benefit bullets, relevant CTA button.

### FR14. Programme Timeline section (ordered 11)
- FR14.1 Title: “PROGRAMME TIMELINE — Key Dates”.
- FR14.2 Horizontal timeline (desktop) / vertical (mobile) of milestones:
  - School Registration (April – May 2026)
  - Student Selection (June – July 2026)
  - Assessment (August 2026)
  - Training (September 2026 – April 2026)
  - Examination (April 2026)
  - Empowerment (May 2026)
- Note: Dates as specified; accuracy outside the given list is not required.

### FR15. Final CTA section (ordered 12)
- FR15.1 Dark navy card with Anambra map silhouette/decoration.
- FR15.2 Text: “Your School Could Be Where Anambra’s Next Digital Innovator Is Discovered.”
- FR15.3 Gold CTA button “Register Your School →”.

### FR16. Footer (ordered 13)
- FR16.1 Dark (deep navy) professional footer.
- FR16.2 Left: ABDSC logo + tagline “Discover. Learn. Compete. Certify. Empower.” + social icons.
- FR16.3 Quick Links column, For Schools column, For Partners column, Contact Us column.
- FR16.4 Copyright line with programme name.

### FR17. Visuals and Images
- FR17.1 All student photography uses realistic Nigerian secondary-school student imagery (Unsplash/Pexels direct URLs; placeholders never solid colour blocks).
- FR17.2 Each image wrapped in rounded corners matching card radius (16px where applicable).

### FR18. Interactions & Motion
- FR18.1 Smooth scroll for anchor navigation.
- FR18.2 Subtle fade/slide-in animations on section mount (using framer-motion or CSS keyframes).
- FR18.3 Hover effects: card lift/shadow, button colour/scale, arrow icons nudge.
- FR18.4 No jarring transitions; mobile preserves content and avoids horizontal overflow.

### FR19. Responsive Behaviour
- FR19.1 Desktop: spacious multi-column layouts; sections respect generous whitespace.
- FR19.2 Tablet: collapsed grids where sensible.
- FR19.3 Mobile: sections stacked; stats/tracks use 2-column where possible; timelines rendered vertically; hamburger menu for nav; `overflow-x: hidden` globally.

### FR20. Accessibility & hygiene
- FR20.1 Semantic HTML (`header`, `nav`, `main`, `section`, `footer`).
- FR20.2 All CTA and nav anchors have accessible labels.
- FR20.3 No inline `style` heavy usage; prefer `sx` and theme tokens.
- FR20.4 Reusable components (e.g., `SectionContainer`, `PrimaryButton`, `SecondaryButton`, `StatCard`, `TrackCard`, `StepCard`, `TimelineNode`, `AudienceCard`).

## Non-Functional Requirements (NFR)
- NFR1. TypeScript strict; no `any` without justification.
- NFR2. `npm run build` completes successfully with no errors.
- NFR3. Mobile width ≤ 390px shows zero horizontal scroll.
- NFR4. Component tree clean; each section a separate component under `components/sections`; shared UI primitives under `components/ui`.
- NFR5. File naming: PascalCase for components, kebab-case for data/config.
- NFR6. Code formatted consistently.

## Constraints
- Tech: Next.js + TypeScript + Material UI (MUI) only; no Tailwind.
- Icons: Lucide and/or MUI icons.
- Font: Inter (from Google Fonts or `next/font`).
- Rounded cards: 16px; buttons ~14px corners as per premium style.
- Do not invent sponsors, partner logos, partner names, or achievements.
- Do not use Lorem Ipsum.

## Dependencies / Assumptions
- Node.js ≥ 18, npm available.
- External imagery: direct Unsplash/Pexels URLs for Nigerian secondary-school students.
- Icons: `lucide-react` and `@mui/icons-material`.
- Animation: `framer-motion` preferred; fallback to CSS keyframes if not installed.

## Open Questions
None resolved via given prompt; will proceed with assumptions above.

## Acceptance Criteria

### Rules (must pass objectively)
- AC-R1: `npm run build` exits with code 0 on a fresh install.
- AC-R2: Page renders 13 sections in the exact order specified (Hero→Impact→About→How It Works→Tracks→Academy→Roadmap→Challenge→Pipeline→Community→Audience→Timeline→Final CTA→Footer).
- AC-R3: Header contains 7 nav links plus gold CTA; mobile hamburger opens drawer with same items.
- AC-R4: Hero includes the exact headline, body, 2 buttons, 4 indicators, and Nigerian students image.
- AC-R5: Impact contains the 5 exact stats with text as specified.
- AC-R6: How It Works lists exactly 6 steps in the exact order with their descriptions.
- AC-R7: Digital Tracks lists exactly 8 tracks on dark navy background.
- AC-R8: Digital Skills Academy lists the same 8 tracks teaser cards.
- AC-R9: 7-month roadmap lists the 7 exact months and labels.
- AC-R10: Challenge Qualification card lists the 5 exact criteria bullets.
- AC-R11: Talent pipeline lists exactly 5 stages: Student→Trainee→Certified→Talent→Fellow.
- AC-R12: Audience cards set includes exactly 3 cards (Schools, Students, Partners & Sponsors).
- AC-R13: Programme timeline lists 6 milestone nodes with the exact labels/dates.
- AC-R14: Final CTA has exact copy and a gold Register button.
- AC-R15: Footer has ABDSC block, 4 link columns, copyright.
- AC-R16: No Tailwind imports, no Tailwind utility classes in JSX/className.
- AC-R17: At `width: 390px`, no horizontal overflow (visually inspected + `document.documentElement.scrollWidth === clientWidth`).
- AC-R18: All imagery uses realistic Nigerian secondary-school student photos (not generic empty-placeholder illustrations).

### Rubrics (evaluative quality thresholds)
- AC-RB1 — Visual fidelity to reference image (1–5; pass ≥ 4).
  - 1: unrecognizable; 2: partial; 3: close but significant gaps; 4: near-pixel-level in layout, spacing, colours, and hierarchy; 5: indistinguishable from reference at a glance.
- AC-RB2 — Component reusability & architecture (1–5; pass ≥ 4).
  - 1: monolithic single file; 2: some splitting; 3: acceptable components; 4: clear UI primitives + sections + theme tokens; 5: exemplary, easily extensible component library.
- AC-RB3 — Responsive polish (1–5; pass ≥ 4).
  - 1: mobile broken; 2: works but overflow/clipping; 3: adequate; 4: great stacking, 2-column grids where appropriate; 5: hand-crafted breakpoints with no wasted space.
- AC-RB4 — Animations & interactions (1–5; pass ≥ 3).
  - 1: none; 2: hover only; 3: fade-in on mount + hover; 4: coordinated section reveals; 5: refined motion without distraction.
- AC-RB5 — Code quality (1–5; pass ≥ 4).
  - 1: messy; 2: works; 3: readable; 4: clean TS, strict mode, consistent patterns; 5: exemplar with robust abstractions.
