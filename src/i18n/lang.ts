/** Every language the site will have. English lives at /, the others under /<lang>/. */
export const LANGS = ['en', 'de', 'hr'] as const;
export type Lang = (typeof LANGS)[number];

export const DEFAULT_LANG: Lang = 'en';

export const HTML_LANG: Record<Lang, string> = { en: 'en-GB', de: 'de-DE', hr: 'hr-HR' };

export const isLang = (value: string): value is Lang => (LANGS as readonly string[]).includes(value);

/** Each language's own name, for the language switch (dictionaries' meta.languageName, pinned in a test). */
export const LANGUAGE_NAME: Record<Lang, string> = { en: 'English', de: 'Deutsch', hr: 'Hrvatski' };
