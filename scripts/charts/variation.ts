import type { ChartVariation } from '../../src/lib/nav';
import { formatDegMin } from '../../src/lib/chartFormat';

/** The variation as printed on the rose, 2°20'E 2016 (6'E), and the needle angle. */
export const variationText = (v: ChartVariation) => ({
  variationText: `${formatDegMin(v.minutes)}E ${v.year} (${v.annualChangeMinutes}'E)`,
  variationDeg: v.minutes / 60,
});
