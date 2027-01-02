/**
 * Progress Tracking Type Definitions
 * SM-2 spaced repetition system integration
 */

export interface LessonReview {
  id?: string;
  scheduledDate: number;
  repetitionDate: number;
  easeFactor: number;
  interval: number;
  repetitions: number;
  lastReviewDate: number;
  grade?: number;
  totalMinutesStudied?: number;
}

export interface PhonemeProgress extends LessonReview {
  phonemeId: string;
  recognitionAccuracy: number;
  productionScore: number;
  perceptionTestsPassed: number;
  totalPerceptionTests: number;
}

export interface UnitProgress extends LessonReview {
  unitId: string;
  lessonCount: number;
  completedLessons: number;
  averageMastery: number;
  phonemesMastered: string[];
  unitsUnlocked: string[];
  dueItems?: string[];
  mastered?: boolean;
  completion?: number;
}

export interface MasteryScore {
  recognition: number;
  understanding: number;
  recall: number;
  production: number;
  overall: number;
}

export interface PhonemeMastery extends MasteryScore {
  phonemeId: string;
  lastPracticed: number;
  streak: number;
}

export type ReviewGrade = 0 | 3 | 4 | 5;

export interface SpacedRepetitionState {
  phonemes: Record<string, PhonemeProgress>;
  units: Record<string, UnitProgress>;
  lastActiveDate: number;
  totalStudyTime: number;
  sessionCount: number;
}

export interface AudioComparisonResult {
  similarity: number;
  matchedPhoneme: string;
  confidence: number;
}