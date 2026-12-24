# Contributing to INSIDE YOU

Thank you for your interest in contributing to **INSIDE YOU**. Contributions that improve clarity, accessibility, personality exploration quality, test coverage, or documentation are welcome.

## Development Setup

```bash
npm install
npm run dev
```

Requires **Node.js 20+** and **npm 10+**.

## Before Opening a Pull Request

Run the same checks used in `.github/workflows/deploy.yml`:

```bash
npm run lint
npm test
npm run build
```

All checks should pass with zero errors.

## Project Guidelines

- **Privacy-first & local-only:** Do not add backends, accounts, analytics, cookies, or external transmission of user answers.
- **No fabricated validity:** INSIDE YOU is a self-reflection tool, not a clinical diagnostic instrument. Keep language nuanced and transparent.
- **Character Mirror assets:** Do not commit copyrighted movie posters, film stills, or comic panels. Keep portraits local under `public/characters/` with culturally respectful representations for mythological figures.
- **Preserve GitHub Pages compatibility:** Keep `base: './'` in `vite.config.ts` and hash-based routing via `src/utils/router.ts`.
- **Keep changes focused:** Match the existing TypeScript, Tailwind CSS v4, and component conventions, and add Vitest tests for engine or scoring changes.

## Reporting Bugs & Suggesting Features

Use the issue templates in `.github/ISSUE_TEMPLATE/` so reports include clear reproduction steps or context.
