import { createContext, useContext, type ReactNode } from 'react';
import { dictionaries, type BuiltLang } from './dictionaries';
import type { Messages } from './messages';
import type { RouteId } from '../routes';

/**
 * Language and route come from the URL: the prerender is told which page it
 * renders, the client reads location.pathname before hydrating, so both sides
 * always render the same tree.
 */
interface PageContext {
  lang: BuiltLang;
  route: RouteId | null;
}

const Ctx = createContext<PageContext>({ lang: 'hr', route: 'home' });

export function PageProvider({ lang, route, children }: PageContext & { children: ReactNode }) {
  return <Ctx.Provider value={{ lang, route }}>{children}</Ctx.Provider>;
}

export const useLang = (): BuiltLang => useContext(Ctx).lang;
export const useRoute = (): RouteId | null => useContext(Ctx).route;
export const useMessages = (): Messages => dictionaries[useContext(Ctx).lang];
