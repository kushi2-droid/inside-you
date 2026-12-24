# INSIDE YOU — The Art of Understanding Yourself

[![Deploy INSIDE YOU to GitHub Pages](https://github.com/kushi2-droid/inside-you/actions/workflows/deploy.yml/badge.svg)](https://github.com/kushi2-droid/inside-you/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-C7AD83.svg)](./LICENSE)
[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-20201D.svg)](https://kushi2-droid.github.io/inside-you/)

> *How well do you really know yourself?*

**INSIDE YOU** is a browser-local personality exploration platform designed to help individuals reflect on their thinking patterns, social energy, emotional regulation, decision-making style, motivation, interpersonal habits, adaptability, and self-perception.

Instead of placing people into rigid boxes or pretending to offer a clinical diagnosis, INSIDE YOU uses 50 carefully crafted prompts across statements, realistic everyday scenarios, and behavioral reflections to produce a combination-based personal portrait.

---

## Live Demo

Visit the live site deployed on GitHub Pages: **[https://kushi2-droid.github.io/inside-you/](https://kushi2-droid.github.io/inside-you/)**

---

## Key Features

- **50-Question Multi-Format Assessment** (`src/data/questions.ts`):
  - **20 Agreement-Scale Statements** (including reverse-scored phrasing to balance acquiescence bias)
  - **20 Realistic Everyday Scenarios** (multi-dimensional weighted choices with no moral judgment)
  - **10 Behavioral Reflection Prompts**
  - Keyboard-first flow (`1–5`, `A–E`, `←`/`→`) with automatic progress saving and resume support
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
  - Dynamic archetypes, overall synthesis, 8-dimension radar chart (`Recharts`), supporting behavioral patterns, strengths, blind spots, internal tensions, and reflection prompts
- **Character Mirror** (`src/pages/CharacterMirrorPage.tsx`, `src/engine/characterMirror.ts`, `src/engine/characterLibrary.ts`):
  - **78 curated characters** evenly balanced across **Movie Characters (26)**, **Superheroes (26)**, and **Hindu Mythology (26)**
  - **81 local 3:4 portrait SVGs** (`78` character portraits + `3` category fallbacks) under `public/characters/`
  - Deterministic matching engine returning Primary, Secondary, and Contrasting matches alongside search, category/universe filters, sorting, and optional behavioral scenario refinements (isolated from original assessment scores)
- **The Other Perspective** (`src/pages/OtherPerspectivePage.tsx`, `src/data/otherPerspectiveQuestions.ts`):
  - Selectable 5, 10, 15, or 20-prompt session asking how someone who knows you well would describe your behavior, followed by a 3-way triangulation comparing **self-description**, **expected outward impression**, and **situational assessment patterns**
- **Decision Simulator** (`src/pages/DecisionSimulatorPage.tsx`, `src/data/decisionDilemmas.ts`):
  - Interactive scenario studio of up to 20 everyday dilemmas (selectable 5 / 10 / 15 / 20 session limit) exploring choices in a live Decision Lens without altering scored assessment results
- **Deep Insights & Reflection Dashboard**:
  - **Personality Paradox Engine**, **Self vs. Behaviour Analysis**, **Hidden Pattern Detection**, and clickable question evidence badges (`src/engine/deepInsights.ts`, `src/components/EvidenceBadgeList.tsx`)
  - **Shareable Personality Identity Card** (`src/components/PersonalityIdentityCard.tsx`)
  - **Profile Comparison & Evolution** (`src/engine/comparison.ts`, `src/components/CompareProfilesPanel.tsx`)
  - **Situational Context Lens & What-If Explorer** (`src/components/ContextLensSection.tsx`)
  - **The Reflection Room & User Dashboard** (`src/components/ReflectionJournalSection.tsx`, `src/components/UserDashboardSection.tsx`): Reflection-derived profile summary and full local reset
- **Export, Print & Theme Support**:
  - Local report snapshots in `localStorage`, Markdown (`.md`) download, dedicated `@media print` styling for PDF export, opt-in shareable summary links (8 aggregate scores only), and Dark/Light theme switching

---

## Routes

Hash-based routing (`src/utils/router.ts`) ensures every route works reliably on GitHub Pages without server-side redirects:

| Route | View |
| --- | --- |
| `#/` | Editorial Landing Page |
| `#/intro` | Assessment Introduction |
| `#/assessment` | 50-Question Assessment |
| `#/analyzing` | Local Scoring Transition |
| `#/results` | Personal Portrait, Radar Chart, Insights & Dashboard |
| `#/character-mirror` | Character Mirror Library & Matching |
| `#/other-perspective` | Outward Impression Triangulation |
| `#/simulator` | Interactive Decision Simulator |
| `#/about` | Framework & Methodology |
| `#/privacy` | Local-First Privacy & Data Controls |

---

## Project Structure

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/         # Bug report & feature request templates
│   ├── pull_request_template.md
│   └── workflows/deploy.yml    # CI lint/test/build & GitHub Pages deploy
├── public/
│   ├── .nojekyll
│   ├── favicon.svg
│   └── characters/             # Local 3:4 SVG portraits (26/26/26 + 3 fallbacks)
├── scripts/                    # Portrait generator, audit generator & asset tests
├── src/
│   ├── components/             # Reusable UI, charts, dashboard & portrait components
│   ├── context/                # Assessment state & localStorage persistence
│   ├── data/                   # Questions, dimensions, dilemmas & character library
│   ├── engine/                 # Scoring, interpretation, matching & unit tests
│   ├── pages/                  # Route views
│   ├── types/                  # TypeScript interfaces
│   └── utils/                  # Router, motion, export, share & storage helpers
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
├── SECURITY.md
└── vite.config.ts
```

---

## Technologies

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion**
- **Lucide React**
- **Recharts**
- **Oxlint** (linting)
- **Vitest** (unit & scoring engine tests)

---

## Installation & Development

### Prerequisites

- Node.js 20+ (CI uses Node.js 22)
- npm 10+

### Setup & Commands

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run linter (oxlint)
npm run lint

# Run unit tests (vitest)
npm test

# Type-check and build for production
npm run build

# Preview production bundle locally
npm run preview
```

---

## GitHub Pages Deployment

INSIDE YOU requires **zero backend services**, **zero API keys**, and **zero environment secrets**.

- `vite.config.ts` uses `base: './'` so generated assets resolve cleanly on both custom domains and GitHub Pages project subpaths.
- Hash-based routing prevents `404` errors on refresh.
- `public/.nojekyll` serves static assets directly.
- Every push to `main` runs `.github/workflows/deploy.yml` (`npm ci`, `npm run lint`, `npm test`, `npm run build`, and deploys `./dist` to GitHub Pages).

---

## Privacy & Responsible Use

- **100% Browser-Local Processing:** All assessment scoring and report generation execute locally in the user's browser.
- **No Registration or Tracking:** No accounts, cookies, or external transmission of individual answers.
- **LocalStorage Control:** In-progress answers, reflections, and optional saved report snapshots remain on the device and can be cleared anytime from the **Privacy** page or User Dashboard.
- **Opt-In Sharing Only:** Shared summary URLs encode only the 8 numeric summary scores (`0–100`), never individual question responses.
- **Not a Clinical Tool:** INSIDE YOU's eight dimensions are a custom self-reflection framework informed conceptually by personality research, not a clinically validated diagnostic test. Scores must not be used for medical evaluation, hiring, or academic admissions.

---

## Contributing & Security

- Please read [CONTRIBUTING.md](./CONTRIBUTING.md) and [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md) before opening a pull request.
- For security reports, see [SECURITY.md](./SECURITY.md).

## License

Released under the [MIT License](./LICENSE) — Copyright (c) 2026 kushi2-droid.
