import type { ReactNode } from 'react';

/** A key fact, set off by the 2px rule the design system reserves for quotes. */
export function KeyBox({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <aside className="my-8 border-l-2 border-ink py-1 pl-6">
      <p className="mb-2 font-grotesk text-xl font-medium">{title}</p>
      <div className="text-soft">{children}</div>
    </aside>
  );
}
