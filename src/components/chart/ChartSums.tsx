import { CHARTS } from '../../data/charts';
import { useLang, useMessages } from '../../i18n/context';
import { fmt } from '../../i18n/format';
import { courseAndDistance, pxToLatLon, type LatLon } from '../../lib/chartGeo';
import { formatCoordinate, formatCourseDegMin, formatDegMin } from '../../lib/chartFormat';
import { norm360, timeMin, variationForYear } from '../../lib/nav';
import { formatNumber, pluralForm } from '../../lib/numberFormat';
import { useCurrentYear } from '../../lib/year';
import { KeyBox } from '../layout/KeyBox';
import { Rich } from '../layout/Rich';

/**
 * The two sums on the chart page that depend on the current year: the
 * variation of practice chart 1 and the worked example on chart 4
 * (prototype lines 1602 and 1667). Both start with the build year and
 * switch to the visitor's year after hydration.
 */

const deg3 = (d: number) => `${String(Math.round(norm360(d)) % 360).padStart(3, '0')}°`;

export function VariationKey() {
  const m = useMessages().chart.variationKey;
  const lang = useLang();
  const year = useCurrentYear();
  const v = CHARTS.chart1.variation;
  const years = year - v.year;
  const change = years * v.annualChangeMinutes;
  return (
    <KeyBox title={m.title}>
      <Rich
        text={fmt(m.text, {
          year,
          years,
          yearsWord: m.years[pluralForm(lang, years)],
          change,
          changeDm: formatDegMin(change),
          result: formatDegMin(variationForYear(v, year)),
        })}
      />
    </KeyBox>
  );
}

/** Speed in knots and deviation in degrees east, as in the prototype. */
const SPEED = 8;
const DEVIATION = 1;

export function WorkedExample() {
  const lang = useLang();
  const m = useMessages().chart;
  const year = useCurrentYear();
  const c = CHARTS.chart4;
  const [from, , to] = c.lights;
  if (!from || !to) throw new Error('chart 4 lights changed, update the worked example');
  const a = pxToLatLon(c, from.x, from.y);
  const b = pxToLatLon(c, to.x, to.y);
  const pos = (p: LatLon) =>
    fmt(m.latLon, { lat: formatCoordinate(lang, p.lat), lon: formatCoordinate(lang, p.lon) });
  const r = courseAndDistance(a, b);
  const distance = Math.round(r.distance * 10) / 10;
  const variation = variationForYear(c.variation, year);
  // Whole degrees from the rose, then the sum in degrees and minutes.
  const pk = Math.round(r.course);
  const mkMinutes = pk * 60 - variation;
  const mk = Math.round(mkMinutes / 60);
  const kk = mk - DEVIATION;
  return (
    <KeyBox title={m.plotting.exampleTitle}>
      <p>
        <Rich
          text={fmt(m.plotting.example, {
            from: pos(a),
            to: pos(b),
            pk: deg3(pk),
            distance: formatNumber(lang, distance),
            year,
            variation: formatDegMin(variation),
            mkExact: formatCourseDegMin(mkMinutes),
            mk: deg3(mk),
            kk: deg3(kk),
            minutes: Math.round(timeMin(distance, SPEED)),
          })}
        />
      </p>
      <p className="mt-3 text-sm">{m.plotting.deviationNote}</p>
    </KeyBox>
  );
}
