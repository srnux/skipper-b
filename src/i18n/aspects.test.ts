import { describe, expect, it } from 'vitest';
import { hr } from './hr';

/**
 * A vessel showing you her port side (red) is heading to your left, so she
 * comes from your right and you give way (DOMAIN_RULES). The prototype had
 * both aspect texts the wrong way round. English and German get their own
 * checks when they are added.
 */
describe('trainer aspect texts (hr)', () => {
  it('red: comes from your right, heading left', () => {
    expect(hr.lights.trainer.aspects.port).toContain('plovi s tvoje desne strane ulijevo');
  });
  it('green: comes from your left, heading right', () => {
    expect(hr.lights.trainer.aspects.starboard).toContain('plovi s tvoje lijeve strane udesno');
  });
});
