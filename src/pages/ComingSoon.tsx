import type { RouteId } from '../routes';
import { useMessages } from '../i18n/context';
import { Band } from '../components/layout/Band';
import { PageHeading } from '../components/layout/PageHeading';
import { PrevNext } from '../components/layout/PrevNext';

/** Placeholder for pages not ported yet. Removed when the last topic is in. */
export function ComingSoon({ route }: { route: RouteId }) {
  const m = useMessages();
  return (
    <>
      <PageHeading route={route}>
        <p className="prose-body mt-6 text-soft">{m.routes[route].description}</p>
      </PageHeading>
      <Band tone="ground">
        <h2 className="text-3xl">{m.ui.comingSoonTitle}</h2>
        <p className="prose-body mt-4">{m.ui.comingSoonText}</p>
      </Band>
      <PrevNext route={route} tone="inverse" />
    </>
  );
}
