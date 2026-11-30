# Handoff: Voditelj brodice B study app

This folder prepares a new Claude Code session that turns the working prototype into a public React app in the style of `srnux/cv-2026`.

| Path | What it is |
| --- | --- |
| `KICKOFF.md` | The prompt to paste into the first Claude Code session. |
| `CLAUDE.md` | Draft `CLAUDE.md` for the new repository. Copy it to the repo root in the first commit and keep it current. |
| `docs/SPEC.md` | Product specification: audience, information architecture, every interactive component, data models, acceptance criteria. |
| `docs/DOMAIN_RULES.md` | Verified domain facts and corrections made while the prototype was reviewed. Regressions here are content bugs. |
| `docs/OPEN_QUESTIONS.md` | Decisions Luka still has to make. Ask, do not guess. |
| `data/glossary.json` | Croatian, English and German nautical terms for consistent translation. |
| `reference/prototype/index.html` | The prototype: one self-contained HTML file with all content and behaviour. Open it in a browser. Source of truth for content and interaction. |
| `reference/prototype/charts/` | The four practice charts as SVG, drawn for this project, free of third-party rights. |
| `reference/chart-generator/` | The Python scripts that drew the charts plus their georeference metadata. To be ported to TypeScript. |

The prototype is a study aid that grew in one conversation. Its structure is not a design to copy. Its content, its interactions and the corrections in `DOMAIN_RULES.md` are what carry over.
