# CLAUDE.md

Guidance for Claude Code in this repository. Keep it true as decisions are made.

## What this is

A public, free study website for the Croatian boat skipper licence, category B (Voditelj brodice B kategorije), at https://skipper.luka-engels.de. Three languages: English at `/`, Croatian at `/hr/`, German at `/de/`. Built from the prototype in `handoff/reference/prototype/index.html`, which stays in the repo as the reference for content and behaviour until every topic is ported. Read `handoff/docs/SPEC.md`, `handoff/docs/DOMAIN_RULES.md` and `handoff/docs/OPEN_QUESTIONS.md` before changing content.

## Commands

pnpm only, one lockfile.

```bash
pnpm dev          # Vite dev server on :6002
pnpm build        # client build + SSR build + prerender of every route in every built language + share cards
pnpm typecheck    # tsc over src/, scripts/, tests/ and vite.config.ts
pnpm test         # Vitest unit tests in src/
pnpm test:build   # Vitest checks of the built dist/ (run pnpm build first)
pnpm format       # Prettier
pnpm review       # translation terms marked for review
pnpm preview
```

`pnpm charts` writes the practice charts (SVG plus georeference JSON) for every built language to `public/charts/<lang>/`. `dev` and `build` run it first, the output is gitignored. There is no ESLint yet: typescript-eslint does not support TypeScript 7. Add it back once it does.

Everything is TypeScript, build scripts included (run through `tsx`). The Python chart scripts in `handoff/reference/chart-generator/` were ported to `scripts/charts/` and stay only as reference.

## Architecture

- React 19, Vite 8, TypeScript 7 strict (`noUncheckedIndexedAccess` on), Tailwind 3.4, Vitest 5. Same pattern as `srnux/cv-2026`.
- No router. `src/routes.ts` lists the study pages (`ROUTES`, English slugs, same in every language) with the 16 prototype topics grouped onto them, and the legal pages (`LEGAL_ROUTES`: imprint, privacy), which are linked from the footer only. `scripts/prerender.ts` writes one HTML file per route and language, `404.html` (English), `sitemap.xml` with hreflang alternates and `lastmod` and `llms.txt`, and inlines the stylesheet into every page. Links are plain `<a>`, every page is a full page load that hydrates.
- The client loads only the page language's dictionary (`index.tsx`, one chunk per language). Components get messages from `PageProvider`, never import `dictionaries.ts` (server, tests and scripts only).
- The pre-paint theme script adds `.js` to `<html>`. Use `no-js` for prerendered fallbacks that only readers without JavaScript need and `js-only` for controls that need it, so the page does not shift when React takes over.
- `src/index.tsx` reads language and route from `location.pathname` (the 404 page carries them in `data-lang` / `data-route` on `#root`) so the hydrated tree matches the server markup.
- SSR rules: no `window`, `document` or `localStorage` during render, only in effects. Content that toggles stays in the DOM with a `hidden` class. Interactive widgets render a complete, readable static version first and enhance after mount (see `BuoyCards`, which shows drawing and description together until hydrated). Never `Math.random()` or `Date` in render. SVG ids must be deterministic (prefer geometry over clipPath ids).
- `lastmod` per URL (`scripts/lastmod.ts`): the last commit date of the page component, its dictionary file in that language and its data file. Shared layout is left out on purpose. Needs full git history, so CI checks out with `fetch-depth: 0`; a shallow clone gives a sitemap without lastmod.
- Head per page: `src/i18n/head.ts`, filled by the Vite plugin in dev and by the prerender in the build.
- Structured data: `src/i18n/structuredData.ts` puts one JSON-LD graph in every head (author, WebSite per language, the page, a breadcrumb below home). Study pages are also a free `LearningResource`, the quiz with type Quiz.
- Share cards (`og:image`, 1200 by 630 PNG): `scripts/og/` draws one per study page and language from the page's `HeroArt`, the light theme colours in `tokens.css` and the page title, and rasterises it with resvg into `dist/og/<lang>/<slug or home>.png` at the end of `pnpm build` (`pnpm og` alone). Legal pages use the home card. The same step draws `favicon.ico` (16, 32, 48 px) and `apple-touch-icon.png` (180 px) from `public/favicon.svg`. resvg reads only TTF, so the script converts the self-hosted @fontsource WOFF files (`woff.ts`). Long titles wrap by measured width and get smaller when one word does not fit the column.

## Content and data

- Language neutral data in `src/data/` (buoys, regulations, scenarios, vessel lights, chart georeference and crops in `charts.ts`, winds and Beaufort, quiz question ids with topic and exam flag. In every dictionary the first quiz answer is the right one). Pure logic in `src/lib/` (light characters and their timing, navigation and chart maths, quiz rounds), each with a test.
- All user visible strings in `src/i18n/<lang>/`, typed by `Messages` in `src/i18n/messages.ts`. Plain strings, `**bold**` is the only markup (`<Rich>`), placeholders via `fmt()`.
- All three languages are built: `dictionaries` is `Record<Lang, Messages>`, so a missing key in any language fails `pnpm typecheck`. Croatian is the source. English and German were translated from it with `handoff/data/glossary.json`. Uncertain terms carry a `// REVIEW(<lang>): ...` comment on the line above, `pnpm review` lists them. Luka reviews them and the comment is deleted once a term is confirmed. Domain numbers are pinned in every language by `src/i18n/facts.test.ts` and `src/data/regulations.test.ts`.
- English and German pages explain international chart notation (Fl, Oc, Iso, Q, W, R, G, seabed S, M, R, G, fog signal Horn) where the Croatian pages explain the Croatian one. Course abbreviations: TC, MC, CC in English, rwK, mwK, MgK, Mw, Abl in German.
- Practice charts: generated by `scripts/charts/` (a port of vk.py, charts.py and gen.py). `rng.ts` reproduces CPython's `random.Random`, so the same seeds give the prototype's islands, light positions and soundings. Isobaths use `clipper-lib` instead of shapely. Labels come from the `chartFile` dictionary section, light characters from `formatLight`. Soundings are placed around the Croatian labels and reused in every language. `scripts/charts/charts.test.ts` checks that the generator and `src/data/charts.ts` (georeference, lights) agree. Chart illustrations are `<ChartCrop>`, the chart file as an SVG `<image>` cropped by `viewBox`, crop boxes in `src/data/charts.ts`.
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

GitHub Actions (`.github/workflows/ci.yml`): typecheck, test, build, test:build on every push and PR. Every push to `main` deploys to GitHub Pages (live since 3 December 2026), "Run workflow" on `main` redeploys by hand. Pages is set to deploy from Actions with the custom domain in the repository settings (`public/CNAME` alone does not set it) and HTTPS enforced. DNS: CNAME `skipper` to `srnux.github.io` at Strato. `public/CNAME` is `skipper.luka-engels.de`.

## Work order (from `handoff/KICKOFF.md`)

Stop for Luka's review after each step, one pull request per topic group.

1. Done: open questions on domain, URLs, routes, repo.
2. Done: layout plan.
3. Done: scaffold plus buoyage end to end in Croatian.
4. Done: all 16 topics ported in Croatian. Open question 6 is answered: keep the three vessel scenario as in the prototype.
5. Done: chart generator in TypeScript and the chart workbench (`components/chart/Workbench.tsx`, arithmetic in `lib/workbench.ts`).
6. Done: English and German dictionaries, uncertain terms marked for Luka's review (`pnpm review`).
7. Done: legal pages (operator details as on luka-engels.de, German binding), sitemap, `llms.txt`, accessibility and performance pass (Lighthouse mobile: accessibility, best practices and SEO 100, performance 92 to 98). A build test checks that no page skips a heading level.
