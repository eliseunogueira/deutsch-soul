// src/features/learning/useLessonProgress.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { useLessonProgress } from './useLessonProgress';

describe('useLessonProgress', () => {
  beforeEach(() => {
    // Reset store state
    useLessonProgress.getState().resetProgress();
  });

  it('recordAttempt adds to attempts array', () => {
    const store = useLessonProgress.getState();
    const attempt = {
      lessonId: 'L01',
      relatedItemId: 'L01-01',
      exerciseId: 'L01-EX01',
      stage: 'practice' as const,
      correct: true,
      timestamp: Date.now(),
      userAnswer: 'Hallo!',
      correctAnswer: 'Hallo!',
    };

    store.recordAttempt(attempt);
    const attempts = useLessonProgress.getState().attempts;
    expect(attempts).toHaveLength(1);
    expect(attempts[0]).toEqual(attempt);
  });

  it('markLessonComplete adds to completedLessons', () => {
    const store = useLessonProgress.getState();
    store.markLessonComplete('L01');
    const completed = useLessonProgress.getState().completedLessons;
    expect(completed).toContain('L01');
  });

  it('markLessonComplete does not duplicate', () => {
    const store = useLessonProgress.getState();
    store.markLessonComplete('L01');
    store.markLessonComplete('L01');
    const completed = useLessonProgress.getState().completedLessons;
    expect(completed).toHaveLength(1);
  });

  it('getLessonStats calculates accuracy', () => {
    const store = useLessonProgress.getState();
    const now = Date.now();

    store.recordAttempt({
      lessonId: 'L01',
      relatedItemId: 'L01-01',
      exerciseId: 'L01-EX01',
      stage: 'practice',
      correct: true,
      timestamp: now,
    });
    store.recordAttempt({
      lessonId: 'L01',
      relatedItemId: 'L01-02',
      exerciseId: 'L01-EX02',
      stage: 'practice',
      correct: false,
      timestamp: now + 1000,
    });
    store.recordAttempt({
      lessonId: 'L01',
      relatedItemId: 'L01-03',
      exerciseId: 'L01-EX03',
      stage: 'practice',
      correct: true,
      timestamp: now + 2000,
    });

    const stats = store.getLessonStats('L01');
    expect(stats.total).toBe(3);
    expect(stats.correct).toBe(2);
    expect(stats.accuracy).toBe(67); // 2/3 = 66.6... rounded to 67
  });

  it('getLessonStats returns zero for unknown lesson', () => {
    const store = useLessonProgress.getState();
    const stats = store.getLessonStats('L99');
    expect(stats.total).toBe(0);
    expect(stats.correct).toBe(0);
    expect(stats.accuracy).toBe(0);
  });

  it('resetProgress clears all', () => {
    const store = useLessonProgress.getState();
    store.recordAttempt({
      lessonId: 'L01',
      relatedItemId: 'L01-01',
      exerciseId: 'L01-EX01',
      stage: 'practice',
      correct: true,
      timestamp: Date.now(),
    });
    store.markLessonComplete('L01');

    store.resetProgress();

    expect(store.attempts).toHaveLength(0);
    expect(store.completedLessons).toHaveLength(0);
  });
});