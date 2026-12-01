/**
 * All four practice charts for one language: SVG text and the georeference
 * (frame, latitude and longitude ranges, charted lights) the workbench reads.
 */
import { CHART_IDS, type ChartId, type ChartLight } from '../../src/data/charts';
import { dictionaries, type BuiltLang } from '../../src/i18n/dictionaries';
import { formatLight } from '../../src/lib/formatLight';
import type { Chart, Labels } from './chart';
import { chart1 } from './chart1';
import { chart2, chart3, chart4 } from './charts234';

export interface ChartGeoref {
  id: ChartId;
  width: number;
  height: number;
  /** Frame in pixels. */
  X0: number;
  X1: number;
  Y0: number;
  Y1: number;
  /** Ranges in minutes of arc, bottom to top and left to right. */
  lat: [number, number];
  lon: [number, number];
  lights: ChartLight[];
}

type Builder = (
  labels: Labels,
  lightText: (c: string) => string,
  soundings?: string[],
) => Chart & { svg: string };
const BUILDERS: Record<ChartId, Builder> = { chart1, chart2, chart3, chart4 };

/**
 * Soundings are placed around the Croatian labels of the prototype and
 * reused in every other language, so all languages show the same chart.
 */
function croatianSoundings(): Record<ChartId, string[]> {
  const labels = dictionaries.hr.chartFile;
  const lightText = (c: string) => formatLight('hr', c);
  return Object.fromEntries(
    CHART_IDS.map((id) => [id, BUILDERS[id](labels, lightText).soundingsSvg]),
  ) as Record<ChartId, string[]>;
}

export function generateCharts(lang: BuiltLang): { id: ChartId; svg: string; georef: ChartGeoref }[] {
  const labels = dictionaries[lang].chartFile;
  const lightText = (c: string) => formatLight(lang, c);
  const soundings = lang === 'hr' ? undefined : croatianSoundings();
  return CHART_IDS.map((id) => {
    const c = BUILDERS[id](labels, lightText, soundings?.[id]);
    return {
      id,
      svg: c.svg,
      georef: {
        id,
        width: c.W,
        height: Math.round(c.H),
        X0: c.X0,
        X1: c.X1,
        Y0: c.Y0,
        Y1: c.Y1,
        lat: [c.lat0, c.lat1],
        lon: [c.lon0, c.lon1],
        lights: c.lights,
      },
    };
  });
}
