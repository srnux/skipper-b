import type { TopicId } from '../../routes';
import { useMessages } from '../../i18n/context';
import { setLearned, useLearned } from '../../lib/progress';

export function LearnedButton({ topic }: { topic: TopicId }) {
  const m = useMessages().ui.learned;
  const done = useLearned().includes(topic);
  return (
    <button
      type="button"
      className="btn-outline mt-10"
      aria-pressed={done}
      onClick={() => setLearned(topic, !done)}
    >
      {done ? `✓ ${m.done}` : m.mark}
    </button>
  );
}
