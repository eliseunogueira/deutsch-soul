import { PHONEMES } from './phonemes';
import { describe, it, expect } from 'vitest';

describe('phonemes data', () => {
  it('has at least the required critical phonemes', () => {
    const ids = PHONEMES.map(p => p.id);
    expect(ids).toContain('vowel_y_long');
    expect(ids).toContain('vowel_y_short');
    expect(ids).toContain('vowel_oe_long');
    expect(ids).toContain('vowel_a_long');
  });

  it('every phoneme has required fields', () => {
    for (const p of PHONEMES) {
      expect(p.id).toBeTypeOf('string');
      expect(p.ipa).toMatch(/^\/.*\/$/);
      expect(['vowel','diphthong','consonant']).toContain(p.category);
      expect(p.articulation.steps).toBeInstanceOf(Array);
      if (p.articulation.steps.length > 0) {
        expect(p.articulation.steps.length).toBeGreaterThan(0);
      }
      expect(p.examples).toBeInstanceOf(Array);
      expect(p.minimalPairSets).toBeInstanceOf(Array);
      expect(['critical','high','medium','easy']).toContain(p.difficulty);
    }
  });
});
