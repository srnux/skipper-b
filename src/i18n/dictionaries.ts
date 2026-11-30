import type { Lang } from './lang';
import type { Messages } from './messages';
import { hr } from './hr';

/**
 * The built languages. Croatian is written first (KICKOFF steps 3 to 5),
 * English and German follow in step 6, when this becomes Record<Lang, Messages>
 * and a missing key in any language fails `pnpm typecheck`.
 */
export const dictionaries = { hr } satisfies Partial<Record<Lang, Messages>>;

export type BuiltLang = keyof typeof dictionaries;
export const BUILT_LANGS = Object.keys(dictionaries) as BuiltLang[];
export const isBuiltLang = (lang: string): lang is BuiltLang => lang in dictionaries;
