# Chart generator (reference, Python)

These scripts drew the four practice charts. The new repo must not run Python, so port them to TypeScript under `scripts/charts/`.

- `vk.py`: the drawing library. Frame, graduated latitude and longitude borders, Mercator scaling, land polygons, isobaths by buffering the land (5, 10, 20 and 50 metre lines), soundings placed by distance to land with exclusion boxes around labels, lights, buoys (all IALA A marks), anchorage, prohibited anchoring, cables, leading lines, sector lights, breakwaters, harbour lights, shoals, wrecks, rocks, compass rose with variation, title block and scale bar.
- `charts.py`: charts 2, 3 and 4 built with `vk.py`. Writes `meta.json` with frame, ranges and every object with a light character.
- `gen.py`: chart 1, written before the library. Writes `meta1.json`.
- Buffering uses the Python library shapely. In TypeScript use a polygon offsetting library or a small Minkowski offset of the smoothed coast.
- Soundings use a seeded random generator. Keep seeds stable so charts do not change between builds.
- Labels are Croatian. The port should take label strings from the dictionaries so each language gets its own chart files.
