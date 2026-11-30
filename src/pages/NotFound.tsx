import { useLang, useMessages } from '../i18n/context';
import { routePath } from '../i18n/paths';
import { Band } from '../components/layout/Band';

export function NotFound() {
  const m = useMessages().ui;
  const lang = useLang();
  return (
    <Band tone="inverse">
      <h1 className="text-4xl">{m.notFoundTitle}</h1>
      <p className="prose-body mt-6">{m.notFoundText}</p>
      <a href={routePath(lang, 'home')} className="btn-outline mt-8 inline-block">
        {m.backHome}
      </a>
    </Band>
  );
}
