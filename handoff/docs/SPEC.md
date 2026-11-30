# Specification

## Audience and purpose

- People preparing for the Croatian boat skipper exam, category B: residents of Croatia and foreign boaters (mostly German and English speaking) who take the Croatian licence.
- Visual learners. The prototype exists because diagrams, animations and practice beat reading regulation text. Keep that: every rule gets a picture, every picture gets a sentence.
- Free and public. No accounts. Progress is stored only in the visitor's browser.

## What the exam looks like (as reported by Luka, who passed in November 2026)

Oral exam in front of a commission of three examiners at the harbour master's office. Questions he got: reading a position from a chart with dividers, direction of travel, depth markings and blue/white shading, isolated danger mark, cardinal marks, the yellow light of an air-cushion vessel, and right of way in three pairs (two power-driven vessels, sailing vessel and power-driven vessel, fishing vessel and sailing vessel). A new regulation with a computer-based exam and mandatory practical training has been announced, so the site must say to check the current format.

## Information architecture (from the prototype, 16 topics)

1. Exam and study plan
2. The boat and its parts
3. Regulations and distance from shore
4. Documents and equipment
5. Collision avoidance (rules, priority ladder, sailing vessels, scenario player)
6. Lights and day shapes (arcs, cards, sailing and towing, air-cushion vessel, trainer)
7. Sound signals
8. Buoyage IALA A (International Association of Marine Aids to Navigation and Lighthouse Authorities, region A)
9. Chart and navigation basics (latitude, longitude, nautical mile, knot, speed, time and distance calculator)
10. Compass and course (variation, deviation, interactive course illustration)
11. Working with a nautical chart (chart reading, light characters, course plotting, position, bearings, workbench)
12. Weather and Adriatic winds
13. Safety and distress calls
14. Manoeuvring, mooring and anchoring, knots
15. Engine and maintenance
16. Review quiz

Recommended: one route per topic or per group of two or three, a home page with the study plan and progress, and the quiz on its own route. TODO in `OPEN_QUESTIONS.md`.

## Cross-cutting features

- Progress: "mark as learned" per topic, progress bar and checkmarks in the navigation. Stored in `localStorage`, read in an effect.
- Theme: the prototype has auto, light and dark. In the new design system the page is built from black and white bands, so decide whether a user toggle is still needed.
- "Asked at the exam" badge on the topics listed above.
- The prototype's countdown to Luka's exam date is personal and is dropped.

## Interactive components (all exist in the prototype, port each one)

Each item names the prototype's element ids or functions so the behaviour can be read in the source.

1. **Scenario player** (`#scSvg`, `SC`, `ORD`, `WHY`, `scPick`, `scMove`). Nine collision situations. The visitor clicks the boats in the order they pass. A correct click animates that boat along its track. The next boat starts only after the previous one has cleared its track. Wrong clicks show a per-scenario hint. Tracks are green for the stand-on vessel, magenta for give-way vessels, red for a vessel breaking the rules. "Start over" and "Show the whole solution". Keyboard: Tab to a boat, Enter to pick. Two scenarios come from Luka's textbook (marked with a star).
2. **COLREG (International Regulations for Preventing Collisions at Sea) basic situations** as tabs: head-on, crossing, overtaking with the overtaking sector.
3. **Lights and day shapes trainer** (`#trainer`, `types`, `dayTypes`, `drawScene`, `drawDay`). Modes night, day and mixed. Night: random vessel type and aspect (ahead, port side, starboard side, astern), four answer options, explanation of direction and who gives way. Includes sailing vessel variants (tricolour, red over green), towing vessels with two or three masthead lights and the yellow towing light seen from astern, air-cushion vessel with a flashing yellow light. Day: vessel silhouettes with shapes on the mast. Ambiguous pairs are excluded on purpose (see `DOMAIN_RULES.md`).
4. **Light and day shape cards** (`lightData`, `lightIcon`). Flip cards with night lights and day shape side by side.
5. **Light arc diagram** generated from angles: masthead 225 degrees, sidelights 112.5 degrees each, sternlight 135 degrees.
6. **Sound signals** (`sounds`, `fog`, `play`). Table with Web Audio playback, short and long blasts scaled for listening.
7. **Buoy cards** (`buoy()`, `ialaData`). Ten marks generated as SVG from bands and topmarks, flip for description. Harbour entry diagram with lateral marks.
8. **Light character table and simulator** (`KAR`, `strip()`, `sched()`, `explain()`, `#lampSel`). Twelve characters (fixed, Fl, Oc, Iso, Fl(3), Q, VQ, IQ, Oc(2), Al, Mo, LFl) drawn as light and dark strips with the period marked. The simulator blinks a lamp in real time for any character from the table or from the practice charts, including the yellow and blue alternating light of the emergency wreck marking buoy.
9. **Speed, time and distance calculator** (`calc()`). The field being calculated is disabled. Shows every step with the visitor's numbers and the rule of sixty shortcut.
10. **Course conversion illustration** (`kcalc()`). True, magnetic and compass north plus the course drawn live from inputs, arcs labelled PK, MK, KK (true, magnetic and compass course), variation and deviation exaggerated for visibility with a caption saying so, step by step working beside it in both directions.
11. **Chart workbench** (`#wb`, `CH`, `loadChart`, `onClick`, `newTask`). Four practice charts. Pan, wheel zoom, pinch zoom, fit, fullscreen mode with a side panel. Tools: read position, course and distance (with magnetic and compass course and passage time), plot position, position from two bearings (true or compass bearings), dead reckoning. Tasks with self-check: read a position, plot a position, course and distance between two objects, read a light character, variation for the current year, compass course. Cursor coordinates hidden during tasks.
12. **Chart crops** (`.crop`). Zoomed fragments of the practice charts used as illustrations in the theory text. In the new app render them as SVG `viewBox` crops of the same chart files, not as CSS background images.
13. **Wind rose** (`winds`). Eight Adriatic winds, click for description.
14. **Quiz** (`Q`). About fifty questions, shuffled answers, explanation after each answer, score. Keep the question bank as data with one entry per language.

## Static diagrams to port as components

Boat parts top and side view, shore distance zones, equipment, latitude and longitude globe, chart excerpt, compass norths, anchoring scope, man overboard manoeuvre, sailing rules, sailing lights, towing, harbour entry, cross bearings, course plotting with a parallel rule.

## Data models (language-neutral)

- `ChartMeta`: `id`, `file`, `width`, `height`, frame `x0 x1 y0 y1` in px, `lat` and `lon` ranges in minutes of arc, `variation` `{ minutes, year, annualChangeMinutes }`, `tolerance` in minutes, `objects[]` with `kind`, `x`, `y`, `character`, plus a name key for the dictionaries. The prototype's `meta.json` and `meta1.json` hold these values.
- `Scenario`: boats (`label`, `kind`, `x`, `y`, `heading`), planned tracks, solution tracks (with stand-on, give-way, waiting and rule-breaking flags, optional speed factor), `order[]`, `standOn`, optional background (`channel`, `port`). Text keys for question, hint, per-step reasons and the explanation.
- `LightCharacter`: parsed form of strings such as `B K Bl(6)+D Bl 15s`. Keep the Croatian abbreviations as the canonical notation and render English and German notation from the parsed form (Fl, Q, LFl and so on).
- `VesselLights`: all-round stack, masthead count and arrangement, sidelights, sternlight, towing light, flashing flag, day shapes.

## Geometry already solved in the prototype

- Chart pixel to latitude and longitude: piecewise linear between grid lines (Mercator is close enough to linear over seven minutes of latitude).
- Distance and course: plane sailing with `dLon * cos(meanLat)`.
- Two bearings: lines through each object at bearing plus 180 degrees, intersection solved in a local nautical mile plane.
- Dead reckoning: `lat + d cos C`, `lon + d sin C / cos(meanLat)`.

## Acceptance criteria

- Every topic is readable with JavaScript disabled (prerendered content), interactive parts enhance it.
- Lighthouse 95 or better on performance, accessibility, best practices and SEO for every route.
- Works from 360px wide phones to desktop, the workbench usable on a phone in fullscreen mode.
- No runtime requests to other origins.
- `pnpm typecheck`, `pnpm test` and `pnpm test:build` pass in CI.
- All three languages complete, no missing keys, no mixed-language pages.
