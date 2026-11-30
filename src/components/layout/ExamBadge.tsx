import { useMessages } from '../../i18n/context';

/** Marks content that was asked at Luka's exam (list in DOMAIN_RULES.md). */
export function ExamBadge() {
  const m = useMessages().ui;
  return (
    <span className="label ml-2 inline-block border border-ink px-2 py-0.5 align-middle text-xs uppercase tracking-wider">
      {m.askedAtExam}
    </span>
  );
}
