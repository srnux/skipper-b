import type { ReactNode } from 'react';

/**
 * A full width band of the design system. "ground" follows the theme
 * (white in light, black in dark), "inverse" is the opposite. Alternate
 * them down the page. See styles/tokens.css.
 */
export function Band({
  tone,
  id,
  labelledBy,
  children,
  className = '',
}: {
  tone: 'ground' | 'inverse';
  id?: string;
  labelledBy?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`band band-pad tone-${tone} ${className}`}>
      <div className="mx-auto max-w-5xl">{children}</div>
    </section>
  );
}
