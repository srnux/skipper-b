/**
 * A light character in words, for the lamp simulator (prototype explain()).
 * Built from the parsed character and the dictionary, so every language gets
 * its own sentence with the right plural forms.
 */
import type { Lang } from '../i18n/lang';
import type { Messages } from '../i18n/messages';
import { fmt } from '../i18n/format';
import type { LightCharacter } from './lightChar';
import { formatNumber, pluralForm } from './numberFormat';

export function describeLight(lang: Lang, lc: LightCharacter, m: Messages['chart']['lamp']): string {
  const parts: string[] = [];
  const counted = (n: number, forms: { one: string; few: string; other: string }) =>
    `${formatNumber(lang, n)} ${forms[pluralForm(lang, n)]}`;

  if (lc.sectored) parts.push(m.sectored);
  else if (lc.alternating)
    parts.push(fmt(m.alternating, { colours: lc.colours.map((c) => m.colours[c]).join(' / ') }));
  else parts.push(lc.colours.map((c) => m.colours[c]).join(' / '));

  if (!(lc.alternating && lc.rhythm === 'F')) {
    const rhythm = fmt(m.rhythms[lc.rhythm], { letter: lc.morse ?? '' });
    const n = lc.group.reduce((a, b) => a + b, 0);
    parts.push(n > 1 ? fmt(m.group, { rhythm, n }) : rhythm);
  }
  if (lc.plusLongFlash) parts.push(m.plusLongFlash);
  if (lc.period !== undefined)
    parts.push(
      fmt(m.period, { n: formatNumber(lang, lc.period), unit: m.seconds[pluralForm(lang, lc.period)] }),
    );
  if (lc.height !== undefined)
    parts.push(
      fmt(m.height, { n: formatNumber(lang, lc.height), unit: m.metres[pluralForm(lang, lc.height)] }),
    );
  const [white, red] = lc.range ?? [];
  if (white !== undefined && red !== undefined) {
    parts.push(fmt(m.rangeSectored, { white: counted(white, m.miles), red: counted(red, m.miles) }));
  } else if (white !== undefined) {
    parts.push(fmt(m.range, { n: formatNumber(lang, white), unit: m.miles[pluralForm(lang, white)] }));
  }
  return parts.join(', ');
}
