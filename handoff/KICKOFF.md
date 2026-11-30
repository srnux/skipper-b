# Kickoff prompt for Claude Code

Paste everything below the line into a new Claude Code session, started in an empty folder that contains this handoff folder as `handoff/`.

---

We are building a public study website for the Croatian boat skipper licence, category B (Voditelj brodice B kategorije), in English, German and Croatian.

Read these first, in this order, before writing any code:

1. `handoff/README.md`
2. `handoff/docs/SPEC.md`
3. `handoff/docs/DOMAIN_RULES.md`
4. `handoff/docs/OPEN_QUESTIONS.md`
5. `handoff/CLAUDE.md`
6. Open `handoff/reference/prototype/index.html` and read its source. It holds all content and every interaction.

Then look at my two existing sites for stack, conventions and visual language:

- https://github.com/srnux/cv-2026 (architecture, prerendering, typed i18n dictionaries, self-hosted fonts, design system in `design-system/`, GitHub Pages deploy, tests). This is the main reference.
- https://github.com/srnux/lupo-portfolio-site (a smaller React and Vite site, newer dependency versions).

Work in this order and stop for my review at the end of each step:

1. Ask me the questions in `OPEN_QUESTIONS.md` that block the scaffold (domain, URL scheme, default language). Wait for answers.
2. Propose the repository layout, routes, data model and component list in a short plan. No code yet.
3. Scaffold the repo (pnpm, Vite, React, TypeScript strict, Tailwind, Vitest, prerender, GitHub Actions) with the design system and one finished topic end to end in Croatian, so the pattern can be reviewed.
4. Port the remaining topics in Croatian, one pull request per topic group.
5. Port the chart generator to TypeScript and the chart workbench.
6. Add the English and German dictionaries using `data/glossary.json`. Mark every term you are unsure of instead of guessing.
7. Legal pages, sitemap, `llms.txt`, final accessibility and performance pass.

Rules that are not negotiable:

- Every fact in `DOMAIN_RULES.md` must survive the port unchanged.
- No Google Fonts, no third-party trackers, no external requests at runtime.
- No content copied from official charts or textbooks. The practice charts in `reference/` are the only charts.
- Each page is in one language only. No mixed-language pages.
- In all prose I sign: no semicolons, no em or en dashes, and every abbreviation is written out in brackets on first use, for example COLREG (International Regulations for Preventing Collisions at Sea).
