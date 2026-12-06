# INSIDE YOU — Deep Personality Exploration Platform

> *How well do you really know yourself?*

**INSIDE YOU** is a browser-local personality exploration platform designed to help individuals reflect on their thinking patterns, social energy, emotional regulation, decision-making style, motivation, interpersonal habits, adaptability, and self-perception.

Instead of placing people into rigid boxes or pretending to offer a clinical diagnosis, INSIDE YOU uses 50 carefully crafted prompts across statements, realistic everyday scenarios, and behavioral reflections to produce a combination-based personal portrait.

---

## Key Features

- **50-Question Multi-Format Assessment** (`src/data/questions.ts`):
  - **20 Agreement-Scale Statements** (including reverse-scored phrasing to balance acquiescence bias)
  - **20 Realistic Everyday Scenarios** (multi-dimensional weighted choices with no moral judgment)
  - **10 Behavioral Reflection Prompts**
- **Eight Interacting Dimensions** (`src/data/dimensions.ts`):
  1. Cognitive Style
  2. Social Orientation
  3. Emotional Patterns
  4. Decision-Making
  5. Motivation
  6. Interpersonal Tendencies
  7. Adaptability
  8. Self-Perception
- **Transparent Local Scoring Engine** (`src/engine/scoring.ts`):
  - Normalized `0–100` weighted scoring across single and multi-dimensional items
  - Reverse-scoring support, missing-answer checks, and division-by-zero safeguards
  - Separate **Response Completeness**, **Internal Consistency**, and **Interpretive Basis** indicators
- **Combination-Based Interpretation Engine** (`src/engine/interpretation.ts`):
  - Generates dynamic archetypes, overall synthesis, 8-dimension radar chart (`Recharts`), supporting behavioral patterns, strengths, blind spots, internal tensions, and reflection prompts
- **Differentiating Self-Exploration Features**:
  - **The Other Perspective** (`src/pages/OtherPerspectivePage.tsx`, `src/data/otherPerspectiveQuestions.ts`): Selectable 5, 10, 15, or 20-prompt session asking how someone who knows you well would describe your behavior, followed by a 3-way triangulation comparing **self-description**, **expected outward impression**, and **situational assessment patterns**
  - **Decision Simulator** (`src/pages/DecisionSimulatorPage.tsx`, `src/data/decisionDilemmas.ts`): Interactive scenario studio of up to 20 realistic everyday dilemmas (selectable 5 / 10 / 15 / 20 session limit) where users explore choices and reflected tendencies in a live Decision Lens without altering their scored assessment
  - **Deep Insights & Evidence Engines** (`src/engine/deepInsights.ts`, `src/components/EvidenceBadgeList.tsx`): **Personality Paradox Engine** (coexisting contradictions), **Self vs. Behaviour Analysis**, transparent **Hidden Pattern Detection** rules, **The Uncomfortable Truth** blind spots, clickable question evidence badges, and explicit **Limitations & Uncertainty**
  - **Shareable Personality Identity Card** (`src/components/PersonalityIdentityCard.tsx`): Privacy-safe summary card showing profile title, short description, top 3 dimensions, distinctive tendency, and assessment date
  - **Personality Evolution & Profile Mirror** (`src/engine/comparison.ts`, `src/components/CompareProfilesPanel.tsx`): Save local snapshots before retaking to track shifts neutrally over time, or paste an opt-in share link to compare mutual dynamics on the Recharts radar chart
  - **Situational Context Lens & What-If Pattern Explorer** (`src/components/ContextLensSection.tsx`): Inspect how your tendencies flex across calm flow, tight deadlines, and conflict, or temporarily nudge dimension sliders in a non-destructive exploration sandbox
  - **The Reflection Room** (`src/components/ReflectionJournalSection.tsx`): Five tailored reflection questions generated from your completed assessment with private browser-local storage and per-note/clear-all deletion
  - **Keyboard-First Assessment Flow**: Number (`1–5`), letter (`A–E`), and arrow shortcuts (`←`/`→`) with an unanswered-item filter inside the review navigator
- **Export, Print & Opt-In Sharing**:
  - Save report snapshots locally in `localStorage`
  - Download reports as Markdown (`.md`)
  - Print / Save as PDF via dedicated `@media print` styling
  - Opt-in shareable summary links containing **only** the 8 aggregate dimension scores (no raw answers or personal metadata)
  - Dark editorial default theme with Light theme toggle

---

## Technologies

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (subtle transitions)
- **Lucide React** (icons)
- **Recharts** (8-dimension radar visualization)
- **Vitest** (unit & psychometric scoring engine tests)

---

## Installation & Development

### Prerequisites

- Node.js 20+ (tested on Node 24)
- npm 10+

### Setup

```bash
npm install
```

### Development Commands

```bash
# Start local development server
npm run dev

# Run linter
npm run lint

# Run unit tests
npm test

# Type-check and build for production
npm run build

# Preview production bundle locally
npm run preview
```

---

## GitHub Pages Deployment

INSIDE YOU requires **zero backend services**, **zero API keys**, and **zero environment secrets**.

- `vite.config.ts` uses `base: './'` so generated assets resolve cleanly under both custom domains and GitHub Pages project subpaths (`https://<username>.github.io/<repo>/`).
- Hash-based routing (`#/intro`, `#/assessment`, `#/analyzing`, `#/results`, `#/about`, `#/privacy`) guarantees refreshing any route on GitHub Pages never triggers a `404`.
- `public/.nojekyll` ensures static assets are served directly.

### Automatic Deployment with GitHub Actions

1. Push this repository to GitHub with `main` as your default branch.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Every push to `main` runs `.github/workflows/deploy.yml` (lint, tests, production build, and Pages deployment).

### Manual Static Deployment

1. Run `npm run build`.
2. Deploy the generated `dist/` folder to GitHub Pages (`gh-pages` branch or any static host).

---

## Privacy & Responsible Use

- **100% Browser-Local Processing:** All assessment scoring and report generation execute locally in the user's browser.
- **No Registration or Tracking:** No accounts, cookies, or external transmission of individual answers.
- **LocalStorage Control:** In-progress answers and optional saved report snapshots remain on the device and can be cleared anytime from the **Privacy** page.
- **Opt-In Sharing Only:** Shared summary URLs encode only the 8 numeric summary scores (`0–100`), never individual question responses.
- **Not a Clinical Tool:** INSIDE YOU's eight dimensions are a custom self-reflection framework informed conceptually by personality research (such as the Big Five), not a clinically validated diagnostic test. Scores must not be used for medical evaluation, hiring, or academic admissions.
