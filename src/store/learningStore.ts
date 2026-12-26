// src/store/learningStore.ts
import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface LearningState {
    completedLessons: string[];
    completedExercises: string[];
    markLessonComplete: (lessonId: string) => void;
    markExerciseComplete: (exerciseId: string) => void;
    resetProgress: () => void;
}

export const useLearningStore = create<LearningState>()(
    persist(
        (set) => ({
            completedLessons: [],
            completedExercises: [],
            markLessonComplete: (lessonId) =>
                set((state) => ({
                    completedLessons: state.completedLessons.includes(lessonId)
                        ? state.completedLessons
                        : [...state.completedLessons, lessonId]
                })),
            markExerciseComplete: (exerciseId) =>
                set((state) => ({
                    completedExercises: state.completedExercises.includes(exerciseId)
                        ? state.completedExercises
                        : [...state.completedExercises, exerciseId]
                })),
            resetProgress: () => set({ completedLessons: [], completedExercises: [] }),
        }),
        { name: 'deutsch-soul-storage' }
    )
);