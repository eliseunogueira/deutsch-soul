import {
  generateABXTest,
  generateSameDiffTest,
  generateOddOneOutTest,
  getABXTestsByDifficulty,
  getPerceptionTestsForPhonemes,
  shuffle,
  getRandomTests,
  calculateDiscriminationAccuracy,
  getPhonemeSimilarity,
  getMinimalPairsForPhoneme
} from './perceptionEngine';
import type { MinimalPairSet, ABXTest } from '../types/exercises';
import { describe, it, expect } from 'vitest';

describe('perception engine', () => {
  describe('generateABXTest', () => {
    it('generates valid ABX test from minimal pair', () => {
      const mp: MinimalPairSet = {
        id: 'MP-01',
        title: 'Test',
        contrast: '/a/ vs /aː/',
        wordA: { word: 'Mann', ipa: '[man]', translation: 'man', audioId: 'phoneme_a_short' },
        wordB: { word: 'Vater', ipa: '[ˈfaːtɐ]', translation: 'father', audioId: 'phoneme_a_long' },
        difficulty: 'medium',
        exerciseTypes: ['abx']
      };
      const test = generateABXTest(mp);
      expect(test.type).toBe('abx');
      expect(test.options).toEqual(['A', 'B']);
      expect(['A', 'B']).toContain(test.correctAnswer);
    });

    it('generates different variants', () => {
      const mp: MinimalPairSet = {
        id: 'MP-01',
        title: 'Test',
        contrast: '/a/ vs /aː/',
        wordA: { word: 'Mann', ipa: '[man]', translation: 'man', audioId: 'phoneme_a_short' },
        wordB: { word: 'Vater', ipa: '[ˈfaːtɐ]', translation: 'father', audioId: 'phoneme_a_long' },
        difficulty: 'medium',
        exerciseTypes: ['abx']
      };
      const test0 = generateABXTest(mp, 0);
      const test1 = generateABXTest(mp, 1);
      const test2 = generateABXTest(mp, 2);
      expect(test0.id).not.toBe(test1.id);
      expect(test1.id).not.toBe(test2.id);
    });
  });

  describe('generateSameDiffTest', () => {
    it('generates valid same/diff test', () => {
      const mp: MinimalPairSet = {
        id: 'MP-01',
        title: 'Test',
        contrast: '/a/ vs /aː/',
        wordA: { word: 'Mann', ipa: '[man]', translation: 'man', audioId: 'phoneme_a_short' },
        wordB: { word: 'Vater', ipa: '[ˈfaːtɐ]', translation: 'father', audioId: 'phoneme_a_long' },
        difficulty: 'medium',
        exerciseTypes: ['same_diff']
      };
      const test = generateSameDiffTest(mp);
      expect(test.type).toBe('same-diff');
      expect(test.audioIds).toHaveLength(2);
      expect(test.correctAnswer).toEqual([0]);
    });
  });

  describe('generateOddOneOutTest', () => {
    it('generates valid odd one out test', () => {
      const phonemes = [
        {
          id: 'vowel_a_short',
          ipa: '/a/',
          germanSpelling: 'a',
          category: 'vowel' as const,
          articulation: { voicing: 'voiceless' as const, steps: [] },
          examples: [],
          minimalPairSets: [],
          difficulty: 'easy' as const
        },
        {
          id: 'vowel_a_long',
          ipa: '/aː/',
          germanSpelling: 'a',
          category: 'vowel' as const,
          articulation: { voicing: 'voiceless' as const, steps: [] },
          examples: [],
          minimalPairSets: [],
          difficulty: 'easy' as const
        },
        {
          id: 'consonant_p',
          ipa: '/p/',
          germanSpelling: 'p',
          category: 'consonant' as const,
          articulation: { voicing: 'voiceless' as const, steps: [] },
          examples: [],
          minimalPairSets: [],
          difficulty: 'easy' as const
        }
      ];
      const test = generateOddOneOutTest(phonemes);
      expect(test.type).toBe('odd-one-out');
      expect(test.audioIds).toHaveLength(3);
      expect(test.correctAnswer).toBeGreaterThanOrEqual(0);
    });

    it('throws error for less than 3 phonemes', () => {
      expect(() => generateOddOneOutTest([])).toThrow();
      expect(() => generateOddOneOutTest([{} as any])).toThrow();
      expect(() => generateOddOneOutTest([{ id: 'a' } as any])).toThrow();
    });
  });

  describe('getABXTestsByDifficulty', () => {
    it('returns tests for specified difficulty', () => {
      const tests = getABXTestsByDifficulty('critical');
      expect(tests.length).toBeGreaterThan(0);
      expect(tests.every(t => t.type === 'abx')).toBe(true);
    });
  });

  describe('shuffle', () => {
    it('returns same elements in different order', () => {
      const arr = [1, 2, 3, 4, 5];
      const shuffled = shuffle(arr);
      expect(shuffled).toHaveLength(5);
      expect(shuffled.sort()).toEqual(arr);
    });

    it('does not mutate original array', () => {
      const arr = [1, 2, 3];
      const arrCopy = [...arr];
      shuffle(arr);
      expect(arr).toEqual(arrCopy);
    });
  });

  describe('getRandomTests', () => {
    it('returns requested number of tests', () => {
      const tests: ABXTest[] = [
        { id: '1', type: 'abx', audioA: 'a1', audioB: 'b1', audioX: 'x1', options: ['A', 'B'], correctAnswer: 'A', explanation: 'test' },
        { id: '2', type: 'abx', audioA: 'a2', audioB: 'b2', audioX: 'x2', options: ['A', 'B'], correctAnswer: 'B', explanation: 'test' },
        { id: '3', type: 'abx', audioA: 'a3', audioB: 'b3', audioX: 'x3', options: ['A', 'B'], correctAnswer: 'A', explanation: 'test' }
      ];
      const random = getRandomTests(tests, 2);
      expect(random).toHaveLength(2);
    });

    it('returns all tests if count > length', () => {
      const tests: ABXTest[] = [
        { id: '1', type: 'abx', audioA: 'a1', audioB: 'b1', audioX: 'x1', options: ['A', 'B'], correctAnswer: 'A', explanation: 'test' },
        { id: '2', type: 'abx', audioA: 'a2', audioB: 'b2', audioX: 'x2', options: ['A', 'B'], correctAnswer: 'B', explanation: 'test' }
      ];
      const random = getRandomTests(tests, 10);
      expect(random).toHaveLength(2);
    });
  });

  describe('calculateDiscriminationAccuracy', () => {
    it('returns 100 for all correct', () => {
      const accuracy = calculateDiscriminationAccuracy(['A', 'B'], ['A', 'B']);
      expect(accuracy).toBe(100);
    });

    it('returns 0 for all wrong', () => {
      const accuracy = calculateDiscriminationAccuracy(['B', 'A'], ['A', 'B']);
      expect(accuracy).toBe(0);
    });

    it('returns 50 for half correct', () => {
      const accuracy = calculateDiscriminationAccuracy(['A', 'B'], ['B', 'B']);
      expect(accuracy).toBe(50);
    });

    it('returns 0 for empty array', () => {
      const accuracy = calculateDiscriminationAccuracy([], []);
      expect(accuracy).toBe(0);
    });
  });

  describe('getPhonemeSimilarity', () => {
    it('returns higher similarity for same category', () => {
      const v1 = { category: 'vowel', articulation: { voicing: 'voiceless' } as any, germanSpelling: 'a' };
      const c1 = { category: 'consonant', articulation: { voicing: 'voiceless' } as any, germanSpelling: 'p' };
      expect(getPhonemeSimilarity(v1 as any, v1 as any)).toBeGreaterThan(getPhonemeSimilarity(v1 as any, c1 as any));
    });
  });

  describe('getMinimalPairsForPhoneme', () => {
    it('returns pairs involving the phoneme', () => {
      const pairs = getMinimalPairsForPhoneme('phoneme_a_short');
      expect(pairs.length).toBeGreaterThan(0);
    });
  });
});