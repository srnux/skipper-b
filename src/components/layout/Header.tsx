import { useEffect, useId, useState } from 'react';
import { useLang, useMessages } from '../../i18n/context';
import { routePath } from '../../i18n/paths';
import { LanguageSwitch } from './LanguageSwitch';
import { ThemeToggle } from './ThemeToggle';
import { TopicList } from './TopicList';

export function Header() {
  const m = useMessages();
  const lang = useLang();
  const [open, setOpen] = useState(false);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="band tone-dark sticky top-0 z-50 border-b border-rule-subtle">
      <a
        href="#main"
        className="label sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:bg-ground focus:px-4 focus:py-2"
      >
        {m.ui.skipToContent}
      </a>
      <div className="mx-auto flex max-w-container flex-wrap items-center justify-between gap-4 px-4 py-3">
        <a href={routePath(lang, 'home')} className="flex items-center gap-3 font-grotesk text-xl font-light">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            aria-hidden="true"
          >
            <path d="M12 3 L12 18 M5 14 Q12 24 19 14" />
            <circle cx="12" cy="4.5" r="1.8" />
            <path d="M8 8 L16 8" />
          </svg>
          {m.meta.siteName}
        </a>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            className="btn-outline"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? m.ui.closeMenu : m.ui.topicsMenu}
          </button>
          <LanguageSwitch />
          <ThemeToggle />
        </div>
      </div>
      <nav
        id={panelId}
        aria-label={m.ui.mainNavigation}
        className={open ? 'border-t border-rule-subtle' : 'hidden'}
      >
        <TopicList className="mx-auto grid max-w-container gap-x-8 px-4 py-4 font-grotesk sm:grid-cols-2 lg:grid-cols-3" />
      </nav>
    </header>
  );
}
