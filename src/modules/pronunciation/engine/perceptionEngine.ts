/**
 * Perception Engine
 * Generates ABX, Same/Diff, and Odd One Out exercises for minimal pair discrimination
 */

import type { Phoneme } from '../types/phoneme';
import type { MinimalPairSet } from '../types/exercises';
import { MINIMAL_PAIRS } from '../data/minimalPairs';
import { PHONEMES } from '../data/phonemes';

export interface ABXTest {
  id: string;
  type: 'abx';
  audioA: string;
  audioB: string;
  audioX: string;
  options: Array<'A' | 'B'>;
  correctAnswer: 'A' | 'B';
  explanation: string;
}

export interface SameDiffTest {
  id: string;
  type: 'same-diff';
  audioIds: string[];
  pairs: Array<{ first: number; second: number }>;
  answers: ('same' | 'diff')[];
  correctAnswer: number[];
  explanation: string;
}

export interface OddOneOutTest {
  id: string;
  type: 'odd-one-out';
  audioIds: string[];
  correctAnswer: number;
  explanation: string;
}

export type PerceptionTest = ABXTest | SameDiffTest | OddOneOutTest;

/**
 * Generate ABX test from minimal pair set
 */
export function generateABXTest(minimalPair: MinimalPairSet, variant: number = 0): ABXTest {
  const variants = ['a-first', 'b-first', 'x-middle'][variant % 3];

  if (variants === 'a-first') {
    return {
      id: `abx-${minimalPair.id}-a-first`,
      type: 'abx',
      audioA: minimalPair.wordA.audioId!,
      audioB: minimalPair.wordB.audioId!,
      audioX: minimalPair.wordA.audioId!,
      options: ['A', 'B'],
      correctAnswer: 'A',
      explanation: `Compare the sounds: "${minimalPair.wordA.word}" /${minimalPair.wordA.ipa}/ vs "${minimalPair.wordB.word}" /${minimalPair.wordB.ipa}/`
    };
  } else if (variants === 'b-first') {
    return {
      id: `abx-${minimalPair.id}-b-first`,
      type: 'abx',
      audioA: minimalPair.wordB.audioId!,
      audioB: minimalPair.wordA.audioId!,
      audioX: minimalPair.wordB.audioId!,
      options: ['A', 'B'],
      correctAnswer: 'B',
      explanation: `Compare the sounds: "${minimalPair.wordB.word}" /${minimalPair.wordB.ipa}/ vs "${minimalPair.wordA.word}" /${minimalPair.wordA.ipa}/`
    };
  } else {
    // X is different from both A and B
    return {
      id: `abx-${minimalPair.id}-x-middle`,
      type: 'abx',
      audioA: minimalPair.wordA.audioId!,
      audioB: minimalPair.wordB.audioId!,
      audioX: minimalPair.wordB.audioId!,
      options: ['A', 'B'],
      correctAnswer: 'B',
      explanation: `Which does "${minimalPair.wordB.word}" /${minimalPair.wordB.ipa}/ match more closely?`
    };
  }
}

/**
 * Generate Same/Diff test from minimal pair set
 */
export function generateSameDiffTest(minimalPair: MinimalPairSet): SameDiffTest {
  const pair1 = [minimalPair.wordA.audioId!, minimalPair.wordB.audioId!];
  const pair2 = [minimalPair.wordA.audioId!, minimalPair.wordA.audioId!];

  return {
    id: `same-diff-${minimalPair.id}`,
    type: 'same-diff',
    audioIds: pair1,
    pairs: [
      { first: 0, second: 1 },
      { first: 0, second: 0 }
    ],
    answers: ['diff', 'same'],
    correctAnswer: [0], // Only first pair is 'diff'
    explanation: `Pair 1: "${minimalPair.wordA.word}" vs "${minimalPair.wordB.word}" - são diferentes. Pair 2: ambas são iguais.`
  };
}

/**
 * Generate Odd One Out test from phoneme group
 */
export function generateOddOneOutTest(phonemes: Phoneme[]): OddOneOutTest {
  if (phonemes.length < 3) {
    throw new Error('Odd one out test requires at least 3 phonemes');
  }

  // Select the phoneme that's most different (highest contrast)
  const oddOneOut = phonemes.reduce((mostDifferent, current, index) => {
    // Simple heuristic: the one with the most unique characteristics
    const isUnique = !phonemes.some((p, i) =>
      i !== index &&
      p.category === current.category &&
      p.articulation.voicing === current.articulation.voicing
    );
    return isUnique ? { index, phoneme: current } : mostDifferent;
  }, { index: 0, phoneme: phonemes[0] });

  const audioIds = phonemes.map(p => `phoneme-${p.id}`);

  return {
    id: `odd-one-out-${oddOneOut.phoneme.id}`,
    type: 'odd-one-out',
    audioIds,
    correctAnswer: oddOneOut.index,
    explanation: `Ouvi atenção para as diferenças: "${phonemes.map(p => p.germanSpelling).join(', ')}". Qual é diferente?`
  };
}

/**
 * Get all ABX tests for a difficulty level
 */
export function getABXTestsByDifficulty(difficulty: 'critical' | 'high' | 'medium'): ABXTest[] {
  return MINIMAL_PAIRS
    .filter(mp => mp.difficulty === difficulty)
    .map(mp => generateABXTest(mp));
}

/**
 * Get all perception tests for a set of phonemes
 */
export function getPerceptionTestsForPhonemes(phonemeIds: string[]): PerceptionTest[] {
  const tests: PerceptionTest[] = [];

  // Generate tests for minimal pairs involving these phonemes
  for (const mp of MINIMAL_PAIRS) {
    if (phonemeIds.includes(mp.wordA.audioId!) || phonemeIds.includes(mp.wordB.audioId!)) {
      if (mp.exerciseTypes.includes('abx')) {
        tests.push(generateABXTest(mp));
      }
      if (mp.exerciseTypes.includes('same_diff')) {
        tests.push(generateSameDiffTest(mp));
      }
      if (mp.exerciseTypes.includes('odd_one_out')) {
        const phonemes = PHONEMES.filter(p =>
          mp.wordA.audioId?.endsWith(p.id) || mp.wordB.audioId?.endsWith(p.id)
        );
        if (phonemes.length >= 3) {
          try {
            tests.push(generateOddOneOutTest(phonemes));
          } catch {
            // Skip if not enough phonemes
          }
        }
      }
    }
  }

  return tests;
}

/**
 * Shuffle array using Fisher-Yates algorithm
 */
export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/**
 * Get random subset of tests
 */
export function getRandomTests(tests: PerceptionTest[], count: number): PerceptionTest[] {
  return shuffle(tests).slice(0, Math.min(count, tests.length));
}

/**
 * Calculate discrimination accuracy
 */
export function calculateDiscriminationAccuracy(
  answers: string[],
  correctAnswers: (string | number)[]
): number {
  if (answers.length === 0) return 0;

  const correct = answers.filter((answer, index) => {
    const correctAnswer = correctAnswers[index];
    return String(answer) === String(correctAnswer);
  }).length;

  return (correct / answers.length) * 100;
}

/**
 * Get phoneme similarity score (0-1, higher = more similar)
 * Used for generating contrast pairs
 */
export function getPhonemeSimilarity(p1: Phoneme, p2: Phoneme): number {
  let score = 0;

  // Same category (vowel/diphthong/consonant)
  if (p1.category === p2.category) score += 0.3;

  // Same voicing
  if (p1.articulation.voicing === p2.articulation.voicing) score += 0.2;

  // Similar position (both front/back, both high/low)
  if (p1.germanSpelling && p2.germanSpelling && p1.germanSpelling.length === p2.germanSpelling.length) score += 0.1;

  // Same roundedness (for vowels)
  if (p1.category === 'vowel' && p1.germanSpelling && p2.germanSpelling) {
    const p1Rounded = ['o', 'u', 'ö', 'ü'].some(c => p1.germanSpelling!.includes(c));
    const p2Rounded = ['o', 'u', 'ö', 'ü'].some(c => p2.germanSpelling!.includes(c));
    if (p1Rounded === p2Rounded) score += 0.1;
  }

  return Math.min(score, 1);
}

/**
 * Find minimal pairs for a given phoneme
 */
export function getMinimalPairsForPhoneme(phonemeId: string): MinimalPairSet[] {
  return MINIMAL_PAIRS.filter(mp =>
    mp.wordA.audioId?.endsWith(phonemeId) || mp.wordB.audioId?.endsWith(phonemeId)
  );
}