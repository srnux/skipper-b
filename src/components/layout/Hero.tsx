import type { ReactNode } from 'react';
import type { StudyRouteId } from '../../routes';
import { HeroArt } from '../heroes/HeroArt';

/**
 * The page hero: a sea coloured band with a chart style illustration for the
 * page's subject (HeroArt), the title on the left. The art sits right and
 * fades back on narrow screens so the text stays readable.
 * Sea, land and magenta are nautical tokens: the hero is the one place in the
 * page chrome where they appear (Luka's decision, 30 November 2026).
 */
export function Hero({ route, children }: { route: StudyRouteId; children: ReactNode }) {
  return (
    <section className="band band-pad tone-ground hero relative overflow-hidden">
      <HeroArt route={route} className="hero-art" />
      <div className="relative mx-auto max-w-5xl [&>*]:max-w-xl">{children}</div>
    </section>
  );
}
