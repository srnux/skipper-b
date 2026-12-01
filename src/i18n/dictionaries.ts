import type { Lang } from './lang';
import type { Messages } from './messages';
import { de } from './de';
import { en } from './en';
import { hr } from './hr';

/**
 * Every language, every key: a missing string in any language fails
 * `pnpm typecheck`. Order is the order of the language switch.
 */
export const dictionaries: Record<Lang, Messages> = { en, de, hr };

export type BuiltLang = Lang;
export const BUILT_LANGS = Object.keys(dictionaries) as BuiltLang[];
export const isBuiltLang = (lang: string): lang is BuiltLang => lang in dictionaries;
