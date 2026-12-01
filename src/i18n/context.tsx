import { createContext, useContext, type ReactNode } from 'react';
import type { Lang } from './lang';
import type { Messages } from './messages';
import type { RouteId } from '../routes';

/**
 * Language and route come from the URL: the prerender is told which page it
 * renders, the client reads location.pathname before hydrating, so both sides
 * always render the same tree.
 */
interface PageContext {
  lang: Lang;
  route: RouteId | null;
  /** The page language's dictionary. The client loads only this one (index.tsx). */
  messages: Messages;
}

const Ctx = createContext<PageContext | null>(null);

export function PageProvider({ children, ...value }: PageContext & { children: ReactNode }) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

const usePage = (): PageContext => {
  const c = useContext(Ctx);
  if (!c) throw new Error('PageProvider missing');
  return c;
};
export const useLang = (): Lang => usePage().lang;
export const useRoute = (): RouteId | null => usePage().route;
export const useMessages = (): Messages => usePage().messages;
