/**
 * Exercise Type Definitions
 * For pronunciation perception and production training
 */

export type ExerciseType =
  | 'listening-recognition'
  | 'production'
  | 'minimal-pair'
  | 'context-matching'
  | 'error-correction'
  | 'recall';

export type PerceptionExerciseType = 'abx' | 'same_diff' | 'odd_one_out';

export interface ExerciseConfig {
  id: string;
  type: ExerciseType;
  title: string;
  description: string;
  durationMinutes?: number;
  itemCount?: number;
}

export interface ListeningExercise {
  id: string;
  audioId: string;
  germanText: string;
  portugueseTranslation: string;
  options: string[];
  correctAnswer: string;
}

export interface ProductionExercise {
  id: string;
  prompt: string;
  expectedPhoneme: string;
  feedback: string;
}

export interface ContextOption {
  id: string;
  text: string;
}

export interface ContextMatchingExercise {
  id: string;
  germanPhrase: string;
  contexts: ContextOption[];
  correctContextIndex: number;
}

export type ErrorType = 'grammar' | 'vocabulary' | 'pronunciation' | 'syntax' | 'spelling';

export interface ErrorCorrectionExercise {
  id: string;
  sentence: string;
  errors: Array<{
    position: number;
    type: ErrorType;
    correction: string;
  }>;
}

export interface RecallExercise {
  id: string;
  germanPhrase: string;
  hints: string[];
}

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

export type PerceptionTest = {
  id: string;
  type: PerceptionExerciseType;
} & (
  | ABXTest
  | SameDiffTest
  | OddOneOutTest
);

export interface MinimalPairSet {
  id: string;
  title: string;
  contrast: string;
  wordA: {
    word: string;
    ipa: string;
    translation: string;
    audioId: string;
  };
  wordB: {
    word: string;
    ipa: string;
    translation: string;
    audioId: string;
  };
  difficulty: 'critical' | 'high' | 'medium';
  exerciseTypes: ('abx' | 'same_diff' | 'odd_one_out')[];
}