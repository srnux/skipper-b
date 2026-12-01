/**
 * pnpm charts: write the practice charts for every built language to
 * public/charts/<lang>/chart-N.svg with chart-N.json next to each.
 * Runs before dev and build. Output is generated, not committed.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { CHARTS } from '../../src/data/charts';
import { BUILT_LANGS } from '../../src/i18n/dictionaries';
import { generateCharts } from './index';

const root = resolve(import.meta.dirname, '..', '..', 'public', 'charts');
for (const lang of BUILT_LANGS) {
  const dir = resolve(root, lang);
  mkdirSync(dir, { recursive: true });
  for (const { id, svg, georef } of generateCharts(lang)) {
    const n = CHARTS[id].number;
    writeFileSync(resolve(dir, `chart-${n}.svg`), `${svg}\n`);
    writeFileSync(resolve(dir, `chart-${n}.json`), `${JSON.stringify(georef)}\n`);
    console.log(`charts: ${lang}/chart-${n}.svg (${(svg.length / 1024).toFixed(1)} kB)`);
  }
}
