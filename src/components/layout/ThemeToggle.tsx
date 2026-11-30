import { useEffect, useState } from 'react';
import { useMessages } from '../../i18n/context';
import { applyTheme, readTheme, storeTheme, THEMES, type ThemeChoice } from '../../lib/theme';

export function ThemeToggle() {
  const m = useMessages().ui.theme;
  // "auto" on the server and in the first client render, the stored value after.
  const [choice, setChoice] = useState<ThemeChoice>('auto');

  useEffect(() => setChoice(readTheme()), []);

  useEffect(() => {
    if (choice !== 'auto') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyTheme('auto');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [choice]);

  const pick = (c: ThemeChoice) => {
    setChoice(c);
    storeTheme(c);
    applyTheme(c);
  };

  return (
    <div role="group" aria-label={m.label} className="flex">
      {THEMES.map((t) => (
        <button
          key={t}
          type="button"
          aria-pressed={choice === t}
          onClick={() => pick(t)}
          className="label -ml-px border border-ink px-2 py-1 text-xs transition-colors duration-150 first:ml-0 hover:bg-ink hover:text-ground aria-pressed:bg-ink aria-pressed:text-ground"
        >
          {m[t]}
        </button>
      ))}
    </div>
  );
}
