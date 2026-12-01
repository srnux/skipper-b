import type { ReactNode } from 'react';
import type { StudyRouteId } from '../../routes';
import { useMessages } from '../../i18n/context';
import { Hero } from './Hero';

export function PageHeading({ route, children }: { route: StudyRouteId; children?: ReactNode }) {
  const m = useMessages();
  return (
    <Hero route={route}>
      <p className="label mb-4 uppercase text-soft">{m.meta.siteName}</p>
      <h1 className="text-4xl leading-tight md:text-5xl">{m.routes[route].title}</h1>
      {children}
    </Hero>
  );
}
