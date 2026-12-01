/**
 * Theme preference: auto follows the system, light and dark are explicit.
 * The page is built from bands (see Band.tsx), the theme decides which
 * band tone is the ground. The inline script in head.ts applies the stored
 * choice to <html data-theme> before the first paint, so nothing flashes.
 */
export const THEME_KEY = 'skipper-theme';
export const THEMES = ['auto', 'light', 'dark'] as const;
export type ThemeChoice = (typeof THEMES)[number];

export function readTheme(storage: () => Storage | null = () => window.localStorage): ThemeChoice {
  try {
    const v = storage()?.getItem(THEME_KEY);
    return v === 'light' || v === 'dark' ? v : 'auto';
  } catch {
    return 'auto';
  }
}

export function storeTheme(
  choice: ThemeChoice,
  storage: () => Storage | null = () => window.localStorage,
): void {
  try {
    if (choice === 'auto') storage()?.removeItem(THEME_KEY);
    else storage()?.setItem(THEME_KEY, choice);
  } catch {
    // Blocked storage only means the choice is not remembered.
  }
}

/** Plain ES5, inlined into <head>. Keep the key and the rule in step with readTheme. */
export const themeScript = `(function(){var t=null;try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}if(t!=='light'&&t!=='dark'){t=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}document.documentElement.setAttribute('data-theme',t);document.documentElement.classList.add('js')})();`;

export function applyTheme(choice: ThemeChoice): void {
  const dark =
    choice === 'dark' || (choice === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
}
