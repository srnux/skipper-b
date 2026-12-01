/**
 * Angles in minutes of arc as degrees and minutes, the way charts write them.
 */
import { HTML_LANG, type Lang } from '../i18n/lang';

/** Whole minutes as degrees and minutes, 220 → 3°40'. Negative values get a minus sign. */
export function formatDegMin(minutes: number): string {
  const sign = minutes < 0 ? '−' : '';
  const m = Math.round(Math.abs(minutes));
  return `${sign}${Math.floor(m / 60)}°${String(m % 60).padStart(2, '0')}'`;
}

/** Latitude or longitude in minutes of arc with tenths, 2562.67 → 42°42,7' in Croatian. */
export function formatCoordinate(lang: Lang, minutes: number): string {
  const tenths = Math.round(minutes * 10);
  const deg = Math.floor(tenths / 600);
  const min = (tenths - deg * 600) / 10;
  const text = new Intl.NumberFormat(HTML_LANG[lang], {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(min);
  return `${deg}°${min < 10 ? '0' : ''}${text}'`;
}

/** A course in whole minutes of arc as three digit degrees and minutes, 10820 → 180°20'. */
export function formatCourseDegMin(minutes: number): string {
  const m = Math.round(((minutes % 21600) + 21600) % 21600);
  return `${String(Math.floor(m / 60)).padStart(3, '0')}°${String(m % 60).padStart(2, '0')}'`;
}
