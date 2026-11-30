import { describe, expect, it } from 'vitest';
import { parseLearned } from './progress';

describe('parseLearned', () => {
  it('keeps known topics in topic order', () => {
    expect(parseLearned('["quiz","buoyage","nope"]')).toEqual(['buoyage', 'quiz']);
  });
  it.each([null, '', 'not json', '{"a":1}', '42'])('treats %s as nothing learned', (raw) => {
    expect(parseLearned(raw)).toEqual([]);
  });
});
