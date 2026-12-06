# Tasks: ABDSC Landing Page

All tasks map to the acceptance criteria in `spec.md`. Priority order is the execution order.

## Task 1: Scaffold Next.js + TypeScript + MUI project and theme
- **Status**: pending
- **Priority**: high
- **Depends On**: none
- **Files to create/modify**:
  - `package.json`
  - `tsconfig.json`
  - `next.config.js` (or `.mjs`)
  - `.gitignore`
  - `src/app/layout.tsx`
  - `src/app/page.tsx`
  - `src/theme/theme.ts`
  - `src/app/globals.css`
- **AC Coverage**: FR1, NFR1, NFR2, AC-R1, AC-R16, AC-RB2
- **Test Requirements (TR)**:
  - TR-R1.1 (rule): `package.json` includes scripts `dev`, `build`, `start`; deps include `next`, `react`, `react-dom`, `typescript`, `@mui/material`, `@emotion/react`, `@emotion/styled`, `@mui/icons-material`, `lucide-react`.
  - TR-R1.2 (rule): `src/theme/theme.ts` exports a `createTheme` result with palette tokens `#062B55`, `#03264A`, `#0B5CAD`, `#F7C62F`, `#12B8E8`, `#F4F8FC`; typography `fontFamily` set to Inter.
  - TR-R1.3 (rule): `src/app/layout.tsx` wraps children in MUI `ThemeProvider` + `CssBaseline`; Inter loaded via `next/font/google`; html `scrollBehavior` smooth.
  - TR-R1.4 (rule): `src/app/page.tsx` is a simple page that imports and renders the future landing layout shell (empty shell placeholder is OK).
  - TR-R1.5 (rule): `src/app/globals.css` declares `html/body` min-height, global `overflow-x: hidden`; resets default margins.
  - TR-RB1 (rubric, pass≥3): Architecture (0-5) — theme token separation, layout structure, and global CSS hygiene. ≥3 required.
- **Completion Evidence**: Record npm install success + `tsc --noEmit` exit 0 or build success after scaffold.

## Task 2: Build UI primitives (reusable components)
- **Status**: pending
- **Priority**: high
- **Depends On**: Task 1
- **Files to create/modify**:
  - `src/components/ui/SectionContainer.tsx`
  - `src/components/ui/PrimaryButton.tsx`
  - `src/components/ui/SecondaryButton.tsx`
  - `src/components/ui/GhostButton.tsx`
  - `src/components/ui/StatCard.tsx`
  - `src/components/ui/TrackCard.tsx`
  - `src/components/ui/StepCard.tsx`
  - `src/components/ui/TimelineNode.tsx`
  - `src/components/ui/AudienceCard.tsx`
  - `src/components/ui/SectionTitle.tsx`
  - `src/components/ui/Reveal.tsx` (fade/slide animations wrapper)
- **AC Coverage**: FR20.4, AC-RB2, AC-RB4
- **Test Requirements (TR)**:
  - TR-R2.1 (rule): All listed components exist and export a typed React component with no `any` types in public props.
  - TR-R2.2 (rule): `PrimaryButton` uses palette `gold` bg + dark navy text; `SecondaryButton` outlined border; `GhostButton` text-only with icon; all with ~14px border-radius.
  - TR-R2.3 (rule): `SectionContainer` applies max-width container + responsive px, generous py via theme spacing.
  - TR-R2.4 (rule): `Reveal` component applies a fade+slide-up animation on mount (framer-motion or CSS keyframes).
  - TR-R2.5 (rule): `StatCard`, `TrackCard`, `StepCard`, `AudienceCard` use 16px `borderRadius`, subtle `boxShadow` + optional `border`.
- **Completion Evidence**: Component file list exists; TypeScript noEmit passes; visual preview (dev server) shows each primitive renders without crash.

## Task 3: Header (nav + mobile drawer + sticky)
- **Status**: pending
- **Priority**: high
- **Depends On**: Tasks 1, 2
- **Files to create/modify**:
  - `src/components/sections/Header.tsx`
  - `src/app/page.tsx` (import Header)
- **AC Coverage**: FR2, FR18.1, FR19.3, AC-R3, AC-R17
- **Test Requirements (TR)**:
  - TR-R3.1 (rule): Desktop nav renders 7 items: Home, About, How It Works, Digital Tracks, Timeline, Partners, FAQ — each links to corresponding section anchor.
  - TR-R3.2 (rule): Gold CTA “Register Your School →” rendered with PrimaryButton.
  - TR-R3.3 (rule): Mobile (<=md) renders hamburger icon that opens MUI Drawer with same 7 nav items + CTA; tapping a link closes drawer.
  - TR-R3.4 (rule): Header `position: sticky` with background/backdrop transition on scroll.
  - TR-R3.5 (rule): No horizontal overflow at 390px (drawer closed) — visual + computed scrollWidth check.
- **Completion Evidence**: Dev server screenshots of desktop + mobile header open drawer; anchor clicks scroll smoothly.

## Task 4: Hero Section
- **Status**: pending
- **Priority**: high
- **Depends On**: Tasks 1, 2
- **Files to create/modify**:
  - `src/components/sections/Hero.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR3, FR17.1, AC-R4, AC-R18
- **Test Requirements (TR)**:
  - TR-R4.1 (rule): Exact eyebrow, headline, body, CTAs copy as in spec.
  - TR-R4.2 (rule): Four indicators with icons and labels: Secondary Schools, Digital Skills, 6–7 Month Training, Talent Empowerment.
  - TR-R4.3 (rule): Right-side image uses Unsplash URL depicting Nigerian secondary-school students with laptops (not a generic placeholder).
  - TR-R4.4 (rule): Background uses dark navy gradient (two palette tokens).
  - TR-R4.5 (rule): At 390px, content stacks, no horizontal overflow.
  - TR-RB1 (rubric, pass≥4): Visual fidelity of hero layout/typography/spacing to reference image (1–5).
- **Completion Evidence**: Dev server screenshot of hero; image src URL confirmed.

## Task 5: Impact Section (5 stats)
- **Status**: pending
- **Priority**: high
- **Depends On**: Tasks 2, 4
- **Files to create/modify**:
  - `src/components/sections/Impact.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR4, AC-R5
- **Test Requirements (TR)**:
  - TR-R5.1 (rule): Title exactly “Our Impact at a Glance”.
  - TR-R5.2 (rule): 5 StatCards with exact labels: “300+ Schools Across Anambra”, “5+ Students Per School”, “6–7 Months Intensive Training”, “6+ Digital Career Tracks”, “100% Certification & Empowerment”.
  - TR-R5.3 (rule): Desktop ≥lg uses 5 columns; tablet 3 columns; mobile 2 columns.
- **Completion Evidence**: Screenshot of section at 3 breakpoints.

## Task 6: About Section
- **Status**: pending
- **Priority**: high
- **Depends On**: Tasks 2, 5
- **Files to create/modify**:
  - `src/components/sections/About.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR5, FR17.1, AC-R18
- **Test Requirements (TR)**:
  - TR-R6.1 (rule): Title exactly “More Than a Competition. It’s a Talent Development Pipeline.”
  - TR-R6.2 (rule): Body describes ABDSC mission as per spec; CTA “Learn More About Us →”.
  - TR-R6.3 (rule): Right image uses realistic Nigerian secondary-school student photo; decorative overlay “Real Skills · Real Projects · Real Opportunities” present.
  - TR-RB1 (rubric, pass≥3): Layout matches reference side-by-side split proportions.
- **Completion Evidence**: Screenshot of section; image URL confirmed.

## Task 7: How It Works (6 connected steps)
- **Status**: pending
- **Priority**: high
- **Depends On**: Tasks 2, 6
- **Files to create/modify**:
  - `src/components/sections/HowItWorks.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR6, AC-R6, FR19
- **Test Requirements (TR)**:
  - TR-R7.1 (rule): Title “A Simple 6-Step Journey”; exactly 6 numbered steps in specified order with descriptions.
  - TR-R7.2 (rule): Desktop renders a connected flow with lines/arrows between steps; mobile stacks vertically.
  - TR-R7.3 (rule): Steps use icon + numbered badge + title + description.
- **Completion Evidence**: Screenshot at desktop and mobile.

## Task 8: Digital Career Tracks (dark navy, 8 cards)
- **Status**: pending
- **Priority**: high
- **Depends On**: Tasks 2, 7
- **Files to create/modify**:
  - `src/components/sections/DigitalTracks.tsx`
  - `src/app/page.tsx`
  - `src/data/tracks.ts`
- **AC Coverage**: FR7, AC-R7
- **Test Requirements (TR)**:
  - TR-R8.1 (rule): Background uses dark navy palette (`#03264A` / `#062B55`).
  - TR-R8.2 (rule): Title + subtitle + gold “Explore All Tracks →” CTA present.
  - TR-R8.3 (rule): 8 TrackCards with exact titles and sub-descriptions as in spec (2 rows × 4 cols on desktop; 4×2 on tablet; 2×4 on mobile).
- **Completion Evidence**: Screenshot of section.

## Task 9: Digital Skills Academy Section
- **Status**: pending
- **Priority**: medium
- **Depends On**: Tasks 2, 8
- **Files to create/modify**:
  - `src/components/sections/DigitalAcademy.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR8, AC-R8
- **Test Requirements (TR)**:
  - TR-R9.1 (rule): Title “DIGITAL SKILLS ACADEMY” + subtitle as specified.
  - TR-R9.2 (rule): Same 8 tracks rendered in light-style cards (not dark navy background).
- **Completion Evidence**: Screenshot of section; compare card style vs section 4.

## Task 10: 7-Month Roadmap
- **Status**: pending
- **Priority**: medium
- **Depends On**: Tasks 2, 9
- **Files to create/modify**:
  - `src/components/sections/Roadmap.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR9, AC-R9, FR19
- **Test Requirements (TR)**:
  - TR-R10.1 (rule): Title “THE 6–7 MONTH DIGITAL ACADEMY”, subtitle, “View Full Curriculum →” CTA.
  - TR-R10.2 (rule): 7 roadmap nodes: Month 1 Foundation, Month 2 Skill Development, Month 3 Intermediate, Month 4 Advanced Skills, Month 5 Real-World Projects, Month 6 Capstone Project, Month 7 Final Assessment.
  - TR-R10.3 (rule): Desktop horizontal flow with connectors; mobile vertical flow.
- **Completion Evidence**: Screenshot desktop + mobile.

## Task 11: Challenge Section (Qualification Criteria)
- **Status**: pending
- **Priority**: high
- **Depends On**: Tasks 2, 10
- **Files to create/modify**:
  - `src/components/sections/Challenge.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR10, AC-R10
- **Test Requirements (TR)**:
  - TR-R11.1 (rule): Title “Knowledge. Projects. Real Impact.”; body on assessments/exam/empowerment.
  - TR-R11.2 (rule): Qualification Criteria card lists 5 exact bullets (70% overall, 60% final, capstone, attendance, practical competence).
  - TR-R11.3 (rule): “What Qualifying Students Receive” panel with bullets matching reference sections (certification, mentorship, etc.).
- **Completion Evidence**: Screenshot of section.

## Task 12: Talent Pipeline Section (5 stages)
- **Status**: pending
- **Priority**: high
- **Depends On**: Tasks 2, 11
- **Files to create/modify**:
  - `src/components/sections/TalentPipeline.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR11, AC-R11, FR19
- **Test Requirements (TR)**:
  - TR-R12.1 (rule): Title “FROM STUDENT TO DIGITAL TALENT — A clear path from potential to opportunity.”
  - TR-R12.2 (rule): 5 stages exactly: Student, Trainee, Certified Student, Digital Talent, Digital Fellow — with sub-labels in parentheses as specified.
  - TR-R12.3 (rule): Connected horizontal flow (desktop); vertical flow (mobile).
- **Completion Evidence**: Screenshot desktop + mobile.

## Task 13: Digital Student Community + Dashboard Mockup
- **Status**: pending
- **Priority**: medium
- **Depends On**: Tasks 2, 12
- **Files to create/modify**:
  - `src/components/sections/Community.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR12, FR19
- **Test Requirements (TR)**:
  - TR-R13.1 (rule): Left: title + “Learn. Connect. Build. Grow.” subtitle + description + CTA “Join the Community →”.
  - TR-R13.2 (rule): Right: dashboard mockup panel (card-based UI) using MUI Box components (not an image).
  - TR-RB1 (rubric, pass≥3): Mockup layout plausibility matches reference dashboard structure.
- **Completion Evidence**: Screenshot of section.

## Task 14: Audience Cards (3 cards)
- **Status**: pending
- **Priority**: high
- **Depends On**: Tasks 2, 13
- **Files to create/modify**:
  - `src/components/sections/AudienceCards.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR13, AC-R12
- **Test Requirements (TR)**:
  - TR-R14.1 (rule): 3 cards exactly: For Schools, For Students, For Partners & Sponsors.
  - TR-R14.2 (rule): Each card contains benefit bullets matching the reference (no invented bullets); CTA button appropriate to each.
- **Completion Evidence**: Screenshot of section.

## Task 15: Programme Timeline Section (6 key dates)
- **Status**: pending
- **Priority**: medium
- **Depends On**: Tasks 2, 14
- **Files to create/modify**:
  - `src/components/sections/ProgrammeTimeline.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR14, AC-R13, FR19
- **Test Requirements (TR)**:
  - TR-R15.1 (rule): Title “PROGRAMME TIMELINE — Key Dates”.
  - TR-R15.2 (rule): 6 milestones with exact labels/dates as in spec.
  - TR-R15.3 (rule): Horizontal nodes on desktop; vertical on mobile.
- **Completion Evidence**: Screenshots desktop + mobile.

## Task 16: Final CTA Section
- **Status**: pending
- **Priority**: high
- **Depends On**: Tasks 2, 15
- **Files to create/modify**:
  - `src/components/sections/FinalCTA.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR15, AC-R14
- **Test Requirements (TR)**:
  - TR-R16.1 (rule): Dark navy card; exact copy: “Your School Could Be Where Anambra’s Next Digital Innovator Is Discovered.”
  - TR-R16.2 (rule): Gold “Register Your School →” CTA button.
  - TR-R16.3 (rule): Anambra map silhouette decorative element (SVG / outline shape) present.
- **Completion Evidence**: Screenshot of section.

## Task 17: Footer (dark professional)
- **Status**: pending
- **Priority**: high
- **Depends On**: Tasks 2, 16
- **Files to create/modify**:
  - `src/components/sections/Footer.tsx`
  - `src/app/page.tsx`
- **AC Coverage**: FR16, AC-R15
- **Test Requirements (TR)**:
  - TR-R17.1 (rule): Dark navy background.
  - TR-R17.2 (rule): Four content columns: ABDSC branding block, Quick Links, For Schools, For Partners, plus Contact block (or contact merged; total 4 areas).
  - TR-R17.3 (rule): Social icons and tagline “Discover. Learn. Compete. Certify. Empower.” present.
  - TR-R17.4 (rule): Copyright line with programme name rendered.
- **Completion Evidence**: Screenshot at desktop + mobile.

## Task 18: Data / imagery sourcing, animations polish, responsive pass
- **Status**: pending
- **Priority**: high
- **Depends On**: Tasks 4, 6, 13
- **Files to create/modify**:
  - `src/data/sections.ts` (copy collections as needed)
  - `src/data/images.ts` (list of student-photo URLs from Unsplash)
  - `src/components/sections/*.tsx` (apply Reveal wrapper + hovers)
- **AC Coverage**: FR17, FR18, FR19, AC-R18, AC-R17, AC-RB1, AC-RB3, AC-RB4
- **Test Requirements (TR)**:
  - TR-R18.1 (rule): All `<img>` tags reference valid Unsplash URLs for Nigerian / African secondary-school students with laptops/tablets (at minimum 3 distinct URLs used across Hero/About).
  - TR-R18.2 (rule): Every section wrapped with reveal-on-mount animations; hover effects on cards + buttons.
  - TR-R18.3 (rule): Chrome DevTools device mode at 390×844: no horizontal scroll, content readable, timelines vertical, stats/tracks 2 columns.
  - TR-RB1 (rubric, pass≥4): Overall visual fidelity to reference image (1–5).
  - TR-RB3 (rubric, pass≥4): Responsive polish (1–5).
  - TR-RB4 (rubric, pass≥3): Animations & interactions (1–5).
- **Completion Evidence**: Recorded screenshots at 1440, 768, 390px; scrollWidth===clientWidth check at 390px.

## Task 19: Lint/typecheck/build verification
- **Status**: pending
- **Priority**: high
- **Depends On**: All prior tasks
- **Files to modify**: potentially none (fix errors discovered)
- **AC Coverage**: NFR1, NFR2, AC-R1, AC-R20.4, AC-RB5
- **Test Requirements (TR)**:
  - TR-R19.1 (rule): `npm run build` completes with exit code 0.
  - TR-R19.2 (rule): TypeScript strict passes (no `any` usages in new code).
  - TR-R19.3 (rule): Sections rendered on the page in the exact required order (verify via JSX order in `page.tsx`).
  - TR-RB5 (rubric, pass≥4): Code quality (1–5).
- **Completion Evidence**: Terminal log of successful build; screenshot of rendered page section list matching order.
