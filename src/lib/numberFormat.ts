import { HTML_LANG, type Lang } from '../i18n/lang';

/** Locale number formatting: 12,5 in Croatian and German, 12.5 in English. */
export const formatNumber = (lang: Lang, n: number, maxFraction = 1): string =>
  new Intl.NumberFormat(HTML_LANG[lang], { maximumFractionDigits: maxFraction }).format(n);

/** A plural category reduced to one, few or other (the forms the dictionaries carry). */
export function pluralForm(lang: Lang, n: number): 'one' | 'few' | 'other' {
  const c = new Intl.PluralRules(HTML_LANG[lang]).select(n);
  return c === 'one' || c === 'few' ? c : 'other';
}

/** A course or bearing as three digits and degrees, 005° or 122,5°. */
export function formatCourse(lang: Lang, deg: number): string {
  const v = Math.round(deg * 10) / 10;
  const whole = Math.floor(v);
  const frac = Math.round((v - whole) * 10);
  const decimal = formatNumber(lang, 0.5).replace(/\d/g, '');
  return `${String(whole).padStart(3, '0')}${frac ? `${decimal}${frac}` : ''}°`;
}
