# Anambra Best Digital Student Challenge (ABDSC)

Landing website for the Anambra Best Digital Student Challenge (ABDSC) — a digital skills
competition and talent pipeline for secondary school students in Anambra State.

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- TypeScript
- Material UI (MUI) + Emotion styled API
- Framer Motion
- Lucide React icons

## Getting Started

Install dependencies and run the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — create a production build
- `npm run start` — run the production build
- `npm run lint` — run ESLint

## Project Structure

```
src/
  app/                  # App Router pages (home, about, digital-tracks, faq, timeline, ...)
  components/
    sections/           # Page sections (Hero, Header, Footer, ...)
    ui/                 # Reusable UI primitives (buttons, cards, ...)
  data/                 # Static content (sections, tracks, images)
  theme/                # MUI theme and registry
public/                 # Static assets
```
