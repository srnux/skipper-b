# Open questions for Luka

Ask these before the scaffold. Do not guess.

1. **Domain.** A subdomain of luka-engels.de, a separate domain, or GitHub Pages under srnux.github.io for now?
2. **Default language and URL scheme.** Croatian at `/` with `/en/` and `/de/`, or English at `/` like cv-2026?
3. **Repository name** and whether it is public from day one.
4. **Routes.** One page per topic (16 routes per language) or grouped pages (for example rules, lights and signals, navigation, seamanship, quiz)?
5. **Theme toggle.** Keep a light and dark switch, or follow the black and white bands of the design system only?
6. **Three vessels scenario.** How does his textbook explain the three vessel sketch? Keep the prototype's rearranged version or replace it.
   **Answered 30 November 2026:** the textbook solves it the same way, A has nobody on her starboard side and goes first. Keep the prototype's scenario, order A, B, C.
7. **Port rule source.** Which regulation states that a vessel leaving port has right of way? If unknown, keep the wording "port regulations".
8. **Translation review.** Who reviews the German and English nautical terms (`data/glossary.json` marks the uncertain ones)? Answered 1 December 2026: Luka reviews them himself. Terms are marked `// REVIEW(<lang>)` in the dictionaries, `pnpm review` lists them.
9. **Imprint and privacy.** Same operator details as luka-engels.de? Answered 1 December 2026: yes, taken from srnux/cv-2026 (public/impressum.html, public/datenschutz.html) and adapted.
10. **Contact.** A contact form like cv-2026 (Web3Forms) for corrections from readers, or an email link only?
