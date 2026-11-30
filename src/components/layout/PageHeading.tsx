import type { ReactNode } from 'react';
import type { RouteId } from '../../routes';
import { useMessages } from '../../i18n/context';
import { Band } from './Band';

export function PageHeading({ route, children }: { route: RouteId; children?: ReactNode }) {
  const m = useMessages();
  return (
    <Band tone="inverse">
      <p className="label mb-4 uppercase text-muted">{m.meta.siteName}</p>
      <h1 className="text-4xl leading-tight md:text-5xl">{m.routes[route].title}</h1>
      {children}
    </Band>
  );
}
