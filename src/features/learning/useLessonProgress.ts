// src/features/learning/useLessonProgress.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Attempt {
  lessonId: string;
  relatedItemId?: string;
  exerciseId?: string;
  stage: 'practice' | 'recall';
  correct: boolean;
  timestamp: number;
  userAnswer?: string;
  correctAnswer?: string;
}

interface LessonProgressState {
  attempts: Attempt[];
  completedLessons: string[];
  recordAttempt: (attempt: Attempt) => void;
  markLessonComplete: (lessonId: string) => void;
  getLessonStats: (lessonId: string) => {
    total: number;
    correct: number;
    accuracy: number;
  };
  resetProgress: () => void;
}

export const useLessonProgress = create<LessonProgressState>()(
  persist(
    (set, get) => ({
      attempts: [],
      completedLessons: [],

      recordAttempt: (attempt) =>
        set((state) => ({
          attempts: [...state.attempts, attempt],
        })),

      markLessonComplete: (lessonId) =>
        set((state) => {
          if (state.completedLessons.includes(lessonId)) return state;
          return { completedLessons: [...state.completedLessons, lessonId] };
        }),

      getLessonStats: (lessonId) => {
        const lessonAttempts = get().attempts.filter(
          (a) => a.lessonId === lessonId,
        );
        const total = lessonAttempts.length;
        const correct = lessonAttempts.filter((a) => a.correct).length;
        return {
          total,
          correct,
          accuracy: total === 0 ? 0 : Math.round((correct / total) * 100),
        };
      },

      resetProgress: () => set({ attempts: [], completedLessons: [] }),
    }),
    {
      name: 'deutsch-soul-progress', // Chave no localStorage
      // O Zustand persiste apenas os campos retornados pelo state por padrão,
      // ignorando funções e estados efêmeros de UI automaticamente.
    },
  ),
);
