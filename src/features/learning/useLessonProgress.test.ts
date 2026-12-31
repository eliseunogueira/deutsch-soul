// src/features/learning/useLessonProgress.test.ts
import { describe, it, expect, beforeEach } from 'vitest';
import { useLessonProgress } from './useLessonProgress';

describe('useLessonProgress', () => {
  beforeEach(() => {
    localStorage.clear();
    useLessonProgress.getState().resetProgress();
  });

  it('deve registrar uma tentativa corretamente', () => {
    const attempt = {
      lessonId: 'L01',
      relatedItemId: 'L01-01',
      exerciseId: 'L01-EX01',
      stage: 'practice' as const,
      correct: true,
      timestamp: Date.now(),
      userAnswer: 'Guten Tag!',
      correctAnswer: 'Guten Tag!',
    };

    useLessonProgress.getState().recordAttempt(attempt);

    const state = useLessonProgress.getState();
    expect(state.attempts).toHaveLength(1);
    expect(state.attempts[0].relatedItemId).toBe('L01-01');
    expect(state.attempts[0].correct).toBe(true);
  });

  it('deve calcular estatísticas da lição com arredondamento correto', () => {
    const now = Date.now();
    useLessonProgress.getState().recordAttempt({
      lessonId: 'L01',
      stage: 'practice',
      correct: true,
      timestamp: now,
    });
    useLessonProgress.getState().recordAttempt({
      lessonId: 'L01',
      stage: 'practice',
      correct: false,
      timestamp: now + 1,
    });
    useLessonProgress.getState().recordAttempt({
      lessonId: 'L01',
      stage: 'recall',
      correct: true,
      timestamp: now + 2,
    });

    const stats = useLessonProgress.getState().getLessonStats('L01');
    expect(stats.total).toBe(3);
    expect(stats.correct).toBe(2);
    expect(stats.accuracy).toBe(67);
  });

  it('deve marcar lição como completa sem duplicar', () => {
    useLessonProgress.getState().markLessonComplete('L01');
    useLessonProgress.getState().markLessonComplete('L01');

    expect(useLessonProgress.getState().completedLessons).toEqual(['L01']);
  });

  it('deve persistir no localStorage imediatamente após recordAttempt', () => {
    useLessonProgress.getState().recordAttempt({
      lessonId: 'L01',
      stage: 'practice',
      correct: true,
      timestamp: Date.now(),
    });

    const stored = JSON.parse(
      localStorage.getItem('deutsch-soul-progress') || '{}',
    );
    expect(stored.state.attempts).toHaveLength(1);
    expect(stored.state.attempts[0].lessonId).toBe('L01');
  });

  it('deve recuperar estado após reload (simulado via localStorage)', () => {
    useLessonProgress.getState().recordAttempt({
      lessonId: 'L01',
      stage: 'practice',
      correct: true,
      timestamp: Date.now(),
    });
    useLessonProgress.getState().markLessonComplete('L01');

    const stored = JSON.parse(
      localStorage.getItem('deutsch-soul-progress') || '{}',
    );
    expect(stored.state.attempts).toHaveLength(1);
    expect(stored.state.completedLessons).toContain('L01');
  });
});
