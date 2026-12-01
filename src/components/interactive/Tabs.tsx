import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

/**
 * Tabs that degrade to stacked sections. Prerendered (and without
 * JavaScript) every panel is shown under its own heading, so nothing is
 * hidden from readers or crawlers. After hydration they become a tablist
 * with arrow key navigation. Inactive panels stay in the DOM, hidden.
 */
export function Tabs({ label, tabs }: { label: string; tabs: { title: string; content: ReactNode }[] }) {
  const [enhanced, setEnhanced] = useState(false);
  const [active, setActive] = useState(0);
  const base = useId();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => setEnhanced(true), []);

  if (!enhanced) {
    return (
      <div>
        {tabs.map((t) => (
          <section key={t.title} className="mt-6">
            <h3 className="label uppercase text-muted">{t.title}</h3>
            {t.content}
          </section>
        ))}
      </div>
    );
  }

  const onKey = (e: KeyboardEvent) => {
    const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!delta) return;
    e.preventDefault();
    const next = (active + delta + tabs.length) % tabs.length;
    setActive(next);
    buttons.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={label} className="mt-6 flex flex-wrap" onKeyDown={onKey}>
        {tabs.map((t, i) => (
          <button
            key={t.title}
            ref={(el) => {
              buttons.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${base}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className="label -ml-px border border-ink px-4 py-2 transition-colors duration-150 first:ml-0 hover:bg-ink hover:text-ground aria-selected:bg-ink aria-selected:text-ground"
          >
            {t.title}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div
          key={t.title}
          role="tabpanel"
          id={`${base}-panel-${i}`}
          aria-labelledby={`${base}-tab-${i}`}
          className={i === active ? '' : 'hidden'}
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}
