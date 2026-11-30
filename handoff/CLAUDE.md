# CLAUDE.md (draft)

Guidance for Claude Code in this repository. Copy into the repo root in the first commit, then keep it true as decisions are made. Sections marked TODO depend on answers in `handoff/docs/OPEN_QUESTIONS.md`.

## What this is

A public, free study website for the Croatian boat skipper licence, category B (Voditelj brodice B kategorije). Three languages: Croatian, English and German. Built from a prototype in `handoff/reference/prototype/index.html`. That file stays in the repo under `handoff/` as the reference for content and behaviour until every topic is ported.

## Commands

pnpm only, one lockfile. Mirror the script names of `srnux/cv-2026`:

```bash
pnpm dev          # Vite dev server
pnpm build        # client build + SSR build + prerender of every route in every language
pnpm charts       # regenerate the practice chart SVGs and their georeference JSON
pnpm typecheck    # tsc over src/ and scripts/
pnpm test         # Vitest unit tests in src/
pnpm test:build   # Vitest checks of the built dist/
pnpm preview
```

Everything is TypeScript, build scripts included (run through `tsx`). The Python chart scripts in `handoff/reference/chart-generator/` are a reference to port, not a build step.

## Architecture

- React, Vite, TypeScript strict, Tailwind, following `srnux/cv-2026`.
- Prerendered at build time like `cv-2026` (`entry-server.tsx` plus `scripts/prerender.ts`), one HTML file per route and language, so search engines and screen readers get real content.
- Same SSR rules as `cv-2026`: no `window`, `document` or `localStorage` during render, only in effects. Content that toggles stays in the DOM with a `hidden` class.
- Routes: one page per topic group, plus a home page and the quiz. TODO: final route list and URL scheme per language.
- Interactive pieces (trainers, workbench, scenario player, simulators) are client components that hydrate on top of prerendered static content: the explanation text must be readable without JavaScript.

## Content and data

- Language-neutral data lives in `src/data/`: chart georeference, light characteristics, buoy definitions, collision scenarios (geometry, order, flags), quiz answer keys, wind directions.
- All user-visible strings live in `src/i18n/<lang>/`, typed against one `Messages` type, so a missing key in any language fails `pnpm typecheck`.
- Domain facts in `handoff/docs/DOMAIN_RULES.md` are tested where they are numbers (distances from shore, speed limits, light arcs, variation arithmetic, course conversion). A test that pins a fact is better than a comment.
- Practice charts are generated from `scripts/charts/` into `public/charts/` with a JSON georeference next to each SVG. The workbench reads the JSON and never hardcodes pixel grids.

## Editorial rules

- No semicolons and no em or en dashes in prose. Date ranges are the only dash exception.
- Every abbreviation is written out in brackets on first use on each page.
- One language per page. Croatian terms like bura or jugo may stay in the English and German text when they are explained.
- Every page carries the note that this is not official exam material and that rules are checked against the current regulation and the harbour master's office.
- Mark content that was actually asked at the exam with the "asked at the exam" badge, from the list in `DOMAIN_RULES.md`.

## Styling

- Visual language of `srnux/cv-2026/design-system`: black and white bands, Space Grotesk and Inter, hairline borders, no radius, no shadows, no gradients.
- Intentional addition to that system: nautical semantic colours, used only inside instructional graphics and never in page chrome. Port light red, starboard green, buoy yellow, buoy black, chart land, chart shallow water, chart magenta. List them in the token file with that usage note.
- Fonts self-hosted through `@fontsource`. Never Google Fonts (DSGVO).
- Respect `prefers-reduced-motion`: animations in the scenario player, light simulator and trainers fall back to a static end state.
- Visible focus on every interactive element. Boats, buoys and chart tools are reachable by keyboard.

## Deployment

GitHub Actions: typecheck, test, build, test:build, deploy to GitHub Pages. TODO: custom domain.
