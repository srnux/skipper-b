import type { Lang } from '../i18n/lang';
import { formatHr, formatIntl, parseLightCharacter } from './lightChar';

/** Croatian pages show Croatian chart notation, the others the international one. */
export const formatLight = (lang: Lang, hr: string): string => {
  const lc = parseLightCharacter(hr);
  return lang === 'hr' ? formatHr(lc) : formatIntl(lc);
};
