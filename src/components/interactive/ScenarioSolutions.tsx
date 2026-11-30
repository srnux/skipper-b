import { SCENARIOS } from '../../data/scenarios';
import { useMessages } from '../../i18n/context';
import { Rich } from '../layout/Rich';

/**
 * Every scenario with its question and answer, as closed <details>.
 * Readable without JavaScript and by crawlers, and does not spoil the
 * player for those who want to try first.
 */
export function ScenarioSolutions() {
  const t = useMessages().collisions.examples;
  return (
    <div className="mt-10">
      <h4 className="font-grotesk text-xl font-medium">{t.allSolutions}</h4>
      <div className="mt-4 border-t border-rule-subtle">
        {SCENARIOS.map((s) => {
          const x = t.scenarios[s.id];
          return (
            <details key={s.id} className="border-b border-rule-subtle py-3">
              <summary className="cursor-pointer font-grotesk">
                {x.title}
                {s.fromTextbook && <span className="text-muted"> ({t.textbook})</span>}
              </summary>
              <p className="mt-3">{x.question}</p>
              <p className="mt-3 font-medium">{x.answerTitle}</p>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-soft">
                {x.answer.map((a) => (
                  <li key={a}>
                    <Rich text={a} />
                  </li>
                ))}
              </ul>
            </details>
          );
        })}
      </div>
    </div>
  );
}
