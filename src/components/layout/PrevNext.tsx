import { ROUTES, type RouteId } from '../../routes';
import { useLang, useMessages } from '../../i18n/context';
import { routePath } from '../../i18n/paths';
import { Band } from './Band';

export function PrevNext({ route, tone }: { route: RouteId; tone: 'ground' | 'inverse' }) {
  const m = useMessages();
  const lang = useLang();
  const i = ROUTES.findIndex((r) => r.id === route);
  const prev = ROUTES[i - 1];
  const next = ROUTES[i + 1];
  return (
    <Band tone={tone}>
      <div className="flex flex-wrap justify-between gap-4">
        {prev ? (
          <a href={routePath(lang, prev.id)} rel="prev" className="btn-outline">
            {'←'} {m.ui.previousPage}: {m.routes[prev.id].nav}
          </a>
        ) : (
          <span />
        )}
        {next && (
          <a href={routePath(lang, next.id)} rel="next" className="btn-outline">
            {m.ui.nextPage}: {m.routes[next.id].nav} {'→'}
          </a>
        )}
      </div>
    </Band>
  );
}
