# CLAUDE.md

Guidance for Claude Code in this repository. Keep it true as decisions are made.

## What this is

A public, free study website for the Croatian boat skipper licence, category B (Voditelj brodice B kategorije), at https://skipper.luka-engels.de. Three languages: English at `/`, Croatian at `/hr/`, German at `/de/`. Built from the prototype in `handoff/reference/prototype/index.html`, which stays in the repo as the reference for content and behaviour until every topic is ported. Read `handoff/docs/SPEC.md`, `handoff/docs/DOMAIN_RULES.md` and `handoff/docs/OPEN_QUESTIONS.md` before changing content.

## Commands

pnpm only, one lockfile.

```bash
pnpm dev          # Vite dev server on :6002
pnpm build        # client build + SSR build + prerender of every route in every built language
pnpm typecheck    # tsc over src/, scripts/, tests/ and vite.config.ts
pnpm test         # Vitest unit tests in src/
pnpm test:build   # Vitest checks of the built dist/ (run pnpm build first)
pnpm format       # Prettier
pnpm preview
```

Planned: `pnpm charts` (step 5, chart generator port). There is no ESLint yet: typescript-eslint does not support TypeScript 7. Add it back once it does.

Everything is TypeScript, build scripts included (run through `tsx`). The Python chart scripts in `handoff/reference/chart-generator/` are a reference to port, not a build step.

## Architecture

- React 19, Vite 8, TypeScript 7 strict (`noUncheckedIndexedAccess` on), Tailwind 3.4, Vitest 5. Same pattern as `srnux/cv-2026`.
- No router. `src/routes.ts` lists the pages (English slugs, same in every language) and the 16 prototype topics grouped onto them. `scripts/prerender.ts` writes one HTML file per route and built language, plus `404.html`. Links are plain `<a>`, every page is a full page load that hydrates.
- `src/index.tsx` reads language and route from `location.pathname` (the 404 page carries them in `data-lang` / `data-route` on `#root`) so the hydrated tree matches the server markup.
- SSR rules: no `window`, `document` or `localStorage` during render, only in effects. Content that toggles stays in the DOM with a `hidden` class. Interactive widgets render a complete, readable static version first and enhance after mount (see `BuoyCards`, which shows drawing and description together until hydrated). Never `Math.random()` or `Date` in render. SVG ids must be deterministic (prefer geometry over clipPath ids).
- Head per page: `src/i18n/head.ts`, filled by the Vite plugin in dev and by the prerender in the build.

## Content and data

- Language neutral data in `src/data/` (buoys, regulations, scenarios, vessel lights, chart georeference and crops in `charts.ts`, winds and Beaufort, quiz question ids with topic and exam flag. In every dictionary the first quiz answer is the right one). Pure logic in `src/lib/` (light characters and their timing, navigation and chart maths, quiz rounds), each with a test.
- All user visible strings in `src/i18n/<lang>/`, typed by `Messages` in `src/i18n/messages.ts`. Plain strings, `**bold**` is the only markup (`<Rich>`), placeholders via `fmt()`.
- Only Croatian is built for now (`dictionaries.ts`). While English is missing, `/` is a noindex redirect to `/hr/`. In step 6 `dictionaries` becomes `Record<Lang, Messages>` so a missing key in any language fails `pnpm typecheck`.
- Practice charts: until step 5 the prototype's Croatian chart SVGs live in `public/charts/hr/chart-N.svg`. Chart illustrations are `<ChartCrop>`, the chart file as an SVG `<image>` cropped by `viewBox`. Crop boxes live in `src/data/charts.ts`, so the regenerated charts must keep their layout or update the boxes.
- Anything that depends on the current year (variation sums) uses `useCurrentYear()` from `src/lib/year.ts`: the build year (`__BUILD_YEAR__`, set in `vite.config.ts`) in the prerender, the visitor's year after hydration.
- Light characters: Croatian chart notation is canonical in data (`B K Bl (6) + D Bl 15s`), parsed by `src/lib/lightChar.ts`, rendered as Croatian on `/hr/` and international notation elsewhere (`formatLight`). `lightSequence.ts` turns a character into light and dark timing for the strips and the lamp, `describeLight.ts` into words.
- Domain facts in `handoff/docs/DOMAIN_RULES.md` are pinned in tests where they are numbers or rules (see `src/data/buoys.test.ts`). A test that pins a fact beats a comment.

## Editorial rules

- No semicolons and no em or en dashes in prose. `src/i18n/editorial.test.ts` enforces this over every dictionary string.
- Every abbreviation is written out in brackets on first use on each page.
- One language per page. Croatian terms like bura or jugo may stay in English and German text when explained.
- Every page carries the "not official exam material" note (footer) and the GitHub Issues link for corrections.
- Content asked at Luka's exam gets `<ExamBadge>` (list in `DOMAIN_RULES.md`).

## Styling

- Visual language of `srnux/cv-2026/design-system`: black and white bands, Space Grotesk and Inter (self-hosted via `@fontsource`, latin and latin-ext for Croatian letters, never Google Fonts), hairline borders, no radius, no shadows, no gradients.
- Bands: `<Band tone="ground" | "inverse">`. `<html data-theme>` (light or dark, set before paint from the auto/light/dark toggle, key `skipper-theme`) decides which tone is white. Header and footer are always black. Without JavaScript the light theme applies. Tokens in `src/styles/tokens.css`, mapped to Tailwind colours `ground`, `ink`, `muted`, `soft`.
- Nautical colours (`--n-*`, `--buoy-*`, `--light-*`) are an intentional addition, for instructional graphics. The one exception in page chrome is the page hero (`Hero.tsx`): a sea coloured band with a chart style illustration per page (`components/heroes/HeroArt.tsx`), decided by Luka on 30 November 2026. Hero art stays right of x 640 in its 1200 by 420 viewBox so it clears the title, is `aria-hidden`, and only uses language neutral text (numbers, units, Adriatic wind names). Never use nautical colours for text, controls or other bands.
- `prefers-reduced-motion`: animations fall back to a static end state. Visible focus on every interactive element, everything reachable by keyboard.

## Progress

"Mark as learned" per topic in `localStorage` (`skipper-learned`), via the store in `src/lib/progress.ts` (`useSyncExternalStore`, empty server snapshot).

## Deployment

GitHub Actions (`.github/workflows/ci.yml`): typecheck, test, build, test:build on every push and PR. Deploy to GitHub Pages is manual (`workflow_dispatch` on `main`) until the site goes public. `public/CNAME` is `skipper.luka-engels.de`.

## Work order (from `handoff/KICKOFF.md`)

Stop for Luka's review after each step, one pull request per topic group.

1. Done: open questions on domain, URLs, routes, repo.
2. Done: layout plan.
3. Done: scaffold plus buoyage end to end in Croatian.
4. Done: all 16 topics ported in Croatian. Open question 6 is answered: keep the three vessel scenario as in the prototype.
5. Chart generator to TypeScript and the chart workbench.
6. English and German dictionaries from `handoff/data/glossary.json`, uncertain terms marked for review.
7. Legal pages (open question 9), sitemap, `llms.txt`, accessibility and performance pass.
