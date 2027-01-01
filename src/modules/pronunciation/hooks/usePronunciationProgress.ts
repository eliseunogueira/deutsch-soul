/**
 * usePronunciationProgress Hook
 * Manages pronunciation lab progress with Zustand store
 */

import { useStore as useZustandStore, create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { PhonemeProgress, UnitProgress, ReviewGrade } from '../types/progress';
import { sm2, getItemsDue } from '../engine/spacedRepetition';

interface PronunciationProgressState {
  // State
  phonemes: Record<string, PhonemeProgress>;
  units: Record<string, UnitProgress>;
  lastActiveDate: number;
  totalStudyTime: number;
  sessionCount: number;
  nextLessonId: string;

  // Actions
  recordPhonemeReview: (phonemeId: string, grade: ReviewGrade, timeSpentSeconds: number) => void;
  recordUnitCompletion: (unitId: string, masteryScore: number) => void;
  getDuePhonemes: () => PhonemeProgress[];
  getDueUnits: () => UnitProgress[];
  resetProgress: () => void;
  updateMastery: (phonemeId: string, score: number) => void;
  getPhonemeProgress: (phonemeId: string) => PhonemeProgress | undefined;
}

const initialState = {
  phonemes: {} as Record<string, PhonemeProgress>,
  units: {} as Record<string, UnitProgress>,
  lastActiveDate: Date.now(),
  totalStudyTime: 0,
  sessionCount: 0,
  nextLessonId: ''
};

export const usePronunciationProgressStore = create<PronunciationProgressState>()(
  persist(
    (set, get) => ({
      ...initialState,

      recordPhonemeReview: (phonemeId: string, grade: ReviewGrade, timeSpentSeconds: number) => {
        const state = get();
        const existing = state.phonemes[phonemeId];

        const sm2Result = sm2(grade, existing?.interval ?? 0, existing?.easeFactor ?? 2.5, existing?.repetitions ?? 0, timeSpentSeconds);

        const newProgress: PhonemeProgress = existing
          ? {
              ...existing,
              ...sm2Result,
              phonemeId,
              recognitionAccuracy: calculateWeightedAccuracy(existing.recognitionAccuracy, grade),
              productionScore: calculateWeightedAccuracy(existing.productionScore, grade),
              lastReviewDate: Date.now(),
              totalMinutesStudied: (existing.totalMinutesStudied || 0) + (timeSpentSeconds / 60),
              repetitionDate: sm2Result.scheduledDate
            }
          : {
              ...sm2Result,
              phonemeId,
              recognitionAccuracy: grade * 20,
              productionScore: grade * 20,
              lastReviewDate: Date.now(),
              repetitionDate: sm2Result.scheduledDate,
              totalMinutesStudied: timeSpentSeconds / 60,
              perceptionTestsPassed: 0,
              totalPerceptionTests: 1,
              repetitions: sm2Result.repetitions
            };

        set({
          phonemes: {
            ...state.phonemes,
            [phonemeId]: newProgress
          },
          lastActiveDate: Date.now(),
          totalStudyTime: state.totalStudyTime + timeSpentSeconds,
          sessionCount: state.sessionCount + 1
        });
      },

      recordUnitCompletion: (unitId: string, masteryScore: number) => {
        const state = get();
        const existing = state.units[unitId];

        const currentLessonCount = existing?.lessonCount ?? 1;
        const newLessonCount = currentLessonCount + 1;
        const newCompleted = (existing?.completedLessons ?? 0) + 1;

        // Calculate grade based on mastery
        const grade = masteryScore >= 80 ? (4 as ReviewGrade) : masteryScore >= 70 ? (3 as ReviewGrade) : (0 as ReviewGrade);

        const sm2Result = sm2(grade, existing?.interval ?? 0, existing?.easeFactor ?? 2.5, existing?.repetitions ?? 0);

        const newProgress: UnitProgress = existing
          ? {
              ...existing,
              ...sm2Result,
              unitId,
              completedLessons: newCompleted,
              lessonCount: newLessonCount,
              averageMastery: (existing.averageMastery + masteryScore) / 2,
              lastReviewDate: Date.now(),
              repetitionDate: sm2Result.scheduledDate
            }
          : {
              ...sm2Result,
              unitId,
              lessonCount: newLessonCount,
              completedLessons: newCompleted,
              averageMastery: masteryScore,
              lastReviewDate: Date.now(),
              repetitionDate: sm2Result.scheduledDate,
              phonemesMastered: [],
              unitsUnlocked: [unitId]
            };

        set({
          units: {
            ...state.units,
            [unitId]: newProgress
          }
        });
      },

      getDuePhonemes: () => {
        const state = get();
        const allPhonemes = Object.values(state.phonemes);
        return getItemsDue(allPhonemes);
      },

      getDueUnits: () => {
        const state = get();
        const allUnits = Object.values(state.units);
        return getItemsDue(allUnits);
      },

      resetProgress: () => {
        set({
          ...initialState,
          lastActiveDate: Date.now(),
          phonemes: {} as Record<string, PhonemeProgress>,
          units: {} as Record<string, UnitProgress>
        });
      },

      updateMastery: (phonemeId: string, score: number) => {
        const state = get();
        const existing = state.phonemes[phonemeId];

        if (existing) {
          set({
            phonemes: {
              ...state.phonemes,
              [phonemeId]: {
                ...existing,
                recognitionAccuracy: score,
                productionScore: score
              }
            }
          });
        }
      },

      getPhonemeProgress: (phonemeId: string) => {
        return get().phonemes[phonemeId];
      }
    }),
    {
      name: 'pronunciation-progress-storage',
      partialize: (state) => ({
        phonemes: state.phonemes,
        units: state.units,
        totalStudyTime: state.totalStudyTime,
        sessionCount: state.sessionCount
      })
    }
  )
);

function calculateWeightedAccuracy(previous: number, grade: ReviewGrade): number {
  const weight = 0.3; // How much new grade affects score
  const newScore = grade * 20;
  return previous * (1 - weight) + newScore * weight;
}

/**
 * Main hook for pronunciation progress management
 */
export function usePronunciationProgress() {
  const store = useZustandStore(usePronunciationProgressStore);

  return {
    // State
    phonemes: store.phonemes,
    units: store.units,
    totalStudyTime: store.totalStudyTime,
    sessionCount: store.sessionCount,
    lastActiveDate: store.lastActiveDate,
    nextLessonId: store.nextLessonId,

    // Computed
    duePhonemes: store.getDuePhonemes(),
    dueUnits: store.getDueUnits(),
    masteredPhonemes: Object.keys(store.phonemes).filter(id =>
      store.phonemes[id].recognitionAccuracy >= 80
    ),

    // Actions
    recordPhonemeReview: store.recordPhonemeReview,
    recordUnitCompletion: store.recordUnitCompletion,
    resetProgress: store.resetProgress,
    updateMastery: store.updateMastery,
    getPhonemeProgress: store.getPhonemeProgress
  };
}

/**
 * Convenience hook for specific phoneme progress
 */
export function usePhonemeProgress(phonemeId: string) {
  const store = useZustandStore(usePronunciationProgressStore);
  return store.getPhonemeProgress(phonemeId);
}

/**
 * Convenience hook for unit progress
 */
export function useUnitProgress(unitId: string) {
  const store = useZustandStore(usePronunciationProgressStore);
  return store.units[unitId];
}