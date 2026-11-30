import { ROUTES } from '../../routes';
import { useLang, useMessages, useRoute } from '../../i18n/context';
import { routePath } from '../../i18n/paths';
import { useLearned } from '../../lib/progress';

/** Every page with a check mark once all its topics are learned. Used in the menu and the footer. */
export function TopicList({ className = '' }: { className?: string }) {
  const lang = useLang();
  const current = useRoute();
  const m = useMessages();
  const learned = useLearned();
  return (
    <ul className={className}>
      {ROUTES.map((r) => {
        const done = r.topics.every((t) => learned.includes(t));
        return (
          <li key={r.id}>
            <a
              href={routePath(lang, r.id)}
              aria-current={r.id === current ? 'page' : undefined}
              className="flex items-baseline gap-2 py-1 hover:underline aria-[current=page]:font-medium aria-[current=page]:underline"
            >
              <span aria-hidden="true" className="inline-block w-4">
                {done ? '✓' : ''}
              </span>
              <span>{m.routes[r.id].nav}</span>
              {done && <span className="sr-only">({m.ui.learned.done})</span>}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
