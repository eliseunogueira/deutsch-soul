import { MINIMAL_PAIRS } from './minimalPairs';
import { describe, it, expect } from 'vitest';

describe('minimal pairs data', () => {
  it('has at least the required minimal pair sets', () => {
    const ids = MINIMAL_PAIRS.map(mp => mp.id);
    expect(ids).toContain('MP-01');
    expect(ids).toContain('MP-07'); // /y/ vs /ø/
    expect(ids).toContain('MP-14'); // /ç/ vs /x/
    expect(ids).toContain('MP-23'); // /pf/ vs /f/
  });

  it('every minimal pair has required fields', () => {
    for (const mp of MINIMAL_PAIRS) {
      expect(mp.id).toMatch(/^MP-\d{2}$/);
      expect(mp.title).toBeTypeOf('string');
      expect(mp.contrast).toMatch(/^\/.*\/$/);
      expect(mp.wordA.word).toBeTypeOf('string');
      expect(mp.wordA.ipa).toMatch(/^\[.*\]$/);
      expect(mp.wordA.translation).toBeTypeOf('string');
      expect(mp.wordA.audioId).toBeTypeOf('string');
      expect(mp.wordB.word).toBeTypeOf('string');
      expect(mp.wordB.ipa).toMatch(/^\[.*\]$/);
      expect(mp.wordB.translation).toBeTypeOf('string');
      expect(mp.wordB.audioId).toBeTypeOf('string');
      expect(['critical', 'high', 'medium']).toContain(mp.difficulty);
      expect(mp.exerciseTypes).toBeInstanceOf(Array);
      for (const type of mp.exerciseTypes) {
        expect(['abx', 'same_diff', 'odd_one_out']).toContain(type);
      }
    }
  });

  it('has diverse difficulty levels', () => {
    const difficulties = MINIMAL_PAIRS.map(mp => mp.difficulty);
    expect(difficulties).toContain('critical');
    expect(difficulties).toContain('high');
    expect(difficulties).toContain('medium');
  });
});