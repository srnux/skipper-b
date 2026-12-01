/**
 * pnpm review: every translation term marked for review, as a Markdown list.
 * Translators mark uncertain terms with a "// REVIEW(<lang>): ..." comment on
 * the line above. Delete the comment once the term is confirmed.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..', 'src', 'i18n');
let total = 0;
for (const lang of ['en', 'de', 'hr']) {
  const dir = resolve(root, lang);
  const lines: string[] = [];
  for (const file of readdirSync(dir)
    .filter((f) => f.endsWith('.ts') && !f.endsWith('.test.ts'))
    .sort()) {
    readFileSync(resolve(dir, file), 'utf8')
      .split('\n')
      .forEach((line, i) => {
        const m = line.match(/\/\/\s*REVIEW(?:\(\w+\))?:\s*(.*)$/);
        if (m) lines.push(`- \`src/i18n/${lang}/${file}:${i + 1}\` ${m[1]}`);
      });
  }
  if (!lines.length) continue;
  total += lines.length;
  console.log(`\n## ${lang} (${lines.length})\n\n${lines.join('\n')}`);
}
console.log(`\n${total} terms to review.`);
