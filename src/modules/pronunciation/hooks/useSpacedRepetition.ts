/**
 * useSpacedRepetition Hook
 * Manages SM-2 spaced repetition logic for pronunciation items
 */

import { useMemo, useCallback } from 'react';
import {
  sm2,
  calculateMastery,
  getItemsDue,
  recommendReviewCount,
  isReadyForReview,
  type ReviewGrade
} from '../engine/spacedRepetition';
import { usePronunciationProgressStore } from './usePronunciationProgress';

interface UseSpacedRepetitionReturn {
  dueItems: string[];
  nextReviewDate: Date | null;
  recordReview: (itemId: string, grade: ReviewGrade, timeSpentSeconds: number) => void;
  scheduleReview: (itemId: string, days: number) => void;
  getMastery: (itemId: string) => number;
  getInterval: (itemId: string) => number;
  getEaseFactor: (itemId: string) => number;
  shouldReview: (itemId: string) => boolean;
  recommendedReviewCount: number;
  resetSchedule: (itemId: string) => void;
}

export function useSpacedRepetition(): UseSpacedRepetitionReturn {
  const {
    phonemes,
    units,
    recordPhonemeReview,
    getPhonemeProgress
  } = usePronunciationProgressStore();

  // Get due items
  const duePhonemes = useMemo(() => {
    return getItemsDue(Object.values(phonemes));
  }, [phonemes]);

  const dueUnits = useMemo(() => {
    return getItemsDue(Object.values(units));
  }, [units]);

  const dueItems = useMemo(() => {
    return [
      ...duePhonemes.map(p => p.phonemeId),
      ...dueUnits.map(u => u.unitId)
    ];
  }, [duePhonemes, dueUnits]);

  // Calculate next review date
  const nextReviewDate = useMemo(() => {
    const allDueTimes = [
      ...duePhonemes.map(p => p.scheduledDate),
      ...dueUnits.map(u => u.scheduledDate)
    ];

    if (allDueTimes.length === 0) return null;

    const minTime = Math.min(...allDueTimes);
    return new Date(minTime);
  }, [duePhonemes, dueUnits]);

  // Record review
  const recordReview = useCallback((itemId: string, grade: ReviewGrade, timeSpentSeconds: number) => {
    const isPhoneme = itemId.startsWith('phoneme-') || Object.keys(phonemes).includes(itemId);

    if (isPhoneme) {
      recordPhonemeReview(itemId, grade, timeSpentSeconds);
    }
    // For units, would call recordUnitCompletion
  }, [phonemes, recordPhonemeReview]);

  // Schedule review for specific number of days
  const scheduleReview = useCallback((itemId: string, days: number) => {
    const scheduledDate = Date.now() + (days * 24 * 60 * 60 * 1000);
    // Would dispatch to store
  }, []);

  // Get mastery percentage
  const getMastery = useCallback((itemId: string): number => {
    const phonemeProgress = Object.values(phonemes).find(p => p.phonemeId === itemId);
    if (phonemeProgress) {
      return calculateMastery([
        phonemeProgress.recognitionAccuracy / 20 as ReviewGrade,
        phonemeProgress.recognitionAccuracy / 20 as ReviewGrade
      ]);
    }
    return 0;
  }, [phonemes]);

  // Get interval for item
  const getInterval = useCallback((itemId: string): number => {
    const progress = getPhonemeProgress(itemId);
    return progress?.interval ?? 0;
  }, [phonemes, getPhonemeProgress]);

  // Get ease factor for item
  const getEaseFactor = useCallback((itemId: string): number => {
    const progress = getPhonemeProgress(itemId);
    return progress?.easeFactor ?? 2.5;
  }, [phonemes, getPhonemeProgress]);

  // Check if item should be reviewed now
  const shouldReview = useCallback((itemId: string): boolean => {
    const progress = getPhonemeProgress(itemId);
    if (!progress) return false;
    return isReadyForReview(progress.scheduledDate);
  }, [phonemes, getPhonemeProgress]);

  // Recommended review count (based on time available)
  const recommendedReviewCount = useMemo(() => {
    const availableTimeMinutes = 15; // Default session time
    return recommendReviewCount(dueItems.length, 20, availableTimeMinutes);
  }, [dueItems]);

  // Reset schedule for item
  const resetSchedule = useCallback((itemId: string) => {
    // Would dispatch reset action to store
  }, []);

  return {
    dueItems,
    nextReviewDate,
    recordReview,
    scheduleReview,
    getMastery,
    getInterval,
    getEaseFactor,
    shouldReview,
    recommendedReviewCount,
    resetSchedule
  };
}

/**
 * Hook for managing a specific item's review schedule
 */
export function useItemSchedule(itemId: string) {
  const { getPhonemeProgress } = usePronunciationProgressStore();

  const progress = getPhonemeProgress(itemId);

  return useMemo(() => ({
    nextReviewDate: progress ? new Date(progress.scheduledDate) : null,
    interval: progress?.interval ?? 0,
    easeFactor: progress?.easeFactor ?? 2.5,
    repetitions: progress?.repetitions ?? 0,
    isOverdue: progress ? Date.now() > progress.scheduledDate : true,
    masteryScore: progress ? calculateItemMastery(progress) : 0
  }), [progress]);
}

function calculateItemMastery(progress: { recognitionAccuracy: number; productionScore: number; perceptionTestsPassed: number; totalPerceptionTests: number }): number {
  const recognition = progress.recognitionAccuracy;
  const production = progress.productionScore;
  const perception = progress.totalPerceptionTests > 0
    ? (progress.perceptionTestsPassed / progress.totalPerceptionTests) * 100
    : 0;

  return (recognition + production + perception) / 3;
}

/**
 * Hook for calculating next review date
 */
export function useNextReviewDate(grade: ReviewGrade, previousInterval: number, previousEaseFactor: number, repetitions: number): Date | null {
  const result = sm2(grade, previousInterval, previousEaseFactor, repetitions);
  return new Date(result.scheduledDate);
}