import { useLang, useMessages } from '../i18n/context';
import { routePath } from '../i18n/paths';
import { Band } from '../components/layout/Band';
import { Rich } from '../components/layout/Rich';

/** Legal notice or privacy policy, from the legal section of the dictionary. German is binding. */
export function LegalPage({ page }: { page: 'imprint' | 'privacy' }) {
  const m = useMessages();
  const lang = useLang();
  const sections = m.legal[page];
  const href = (h: string) => (h.startsWith('route:') ? routePath(lang, h.slice(6) as 'imprint') : h);
  return (
    <>
      <Band tone="inverse">
        <p className="label uppercase text-muted">{m.meta.siteName}</p>
        <h1 className="mt-4 text-4xl md:text-6xl">{m.routes[page].title}</h1>
        <p className="mt-6 text-soft">{m.legal.bindingNote}</p>
      </Band>
      <Band tone="ground">
        <div className="max-w-prose">
          {sections.map((s) => (
            <section key={s.heading} className="mb-10">
              <h2 className="text-2xl">{s.heading}</h2>
              {s.paragraphs.map((p, i) => (
                <div key={p}>
                  <p className="mt-3">
                    <Rich text={p} />
                  </p>
                  {i === 0 && s.list && (
                    <ul className="mt-3 list-disc space-y-1 pl-5">
                      {s.list.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
              {s.links?.map((l) => (
                <p key={l.href} className="mt-3">
                  <a
                    href={href(l.href)}
                    className="underline hover:no-underline"
                    {...(l.href.startsWith('http') ? { rel: 'noopener' } : {})}
                  >
                    {l.label}
                  </a>
                </p>
              ))}
            </section>
          ))}
          <p className="text-sm text-muted">{m.legal.updated}</p>
        </div>
      </Band>
    </>
  );
}
