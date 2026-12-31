// src/features/learning/masteryCalculator.test.ts
import { describe, it, expect } from 'vitest';
import { calculateItemMastery } from './masteryCalculator';
import type { Attempt } from './useLessonProgress';

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

function makeAttempt(
  overrides: Partial<Attempt> & Pick<Attempt, 'correct' | 'timestamp'>,
): Attempt {
  return {
    lessonId: 'L01',
    relatedItemId: 'L01-01',
    exerciseId: 'L01-EX01',
    stage: 'practice',
    ...overrides,
  };
}

describe('calculateItemMastery', () => {
  const FIXED_NOW = 1_700_000_000_000;

  it('separa erro em sessão anterior de acerto na 1ª tentativa após gap > 2h', () => {
    const t0 = FIXED_NOW;
    const attempts: Attempt[] = [
      makeAttempt({ correct: false, timestamp: t0 }),
      makeAttempt({ correct: true, timestamp: t0 + 60_000 }), // Recuperação na mesma sessão
      makeAttempt({ correct: true, timestamp: t0 + 3 * DAY }), // Nova sessão, 1ª tentativa correta
    ];

    const [item] = calculateItemMastery(attempts, FIXED_NOW + 3 * DAY);
    expect(item.sessionsCount).toBe(2);
    expect(item.firstTryCorrect).toBe(1);
    expect(item.recoveredAfterRetry).toBe(1);
    expect(item.masteryScore).toBe(53); // (1*1.0 + 1*0.6) / 3
  });

  it('mantém retry dentro da mesma sessão quando o gap é <= 2h', () => {
    const t0 = FIXED_NOW;
    const attempts: Attempt[] = [
      makeAttempt({ correct: false, timestamp: t0 }),
      makeAttempt({ correct: true, timestamp: t0 + 90 * 60 * 1000 }), // 1.5h depois
    ];

    const [item] = calculateItemMastery(attempts, t0 + 90 * 60 * 1000);
    expect(item.sessionsCount).toBe(1);
    expect(item.firstTryCorrect).toBe(0);
    expect(item.recoveredAfterRetry).toBe(1);
    expect(item.masteryScore).toBe(30); // (0*1.0 + 1*0.6) / 2
  });

  it('aciona needsReview por baixa pontuação ou recência', () => {
    const t0 = FIXED_NOW;
    const attempts: Attempt[] = [
      makeAttempt({ correct: false, timestamp: t0 }),
      makeAttempt({ correct: false, timestamp: t0 + 60_000 }),
    ];

    const [item] = calculateItemMastery(attempts, t0 + 60_000);
    expect(item.masteryScore).toBe(0);
    expect(item.needsReview).toBe(true);
  });

  it('ignora tentativas sem relatedItemId', () => {
    const result = calculateItemMastery([
      makeAttempt({
        relatedItemId: undefined as any,
        correct: true,
        timestamp: FIXED_NOW,
      }),
    ]);
    expect(result).toHaveLength(0);
  });

  it('lida coerentemente com ausência de exerciseId', () => {
    const t0 = FIXED_NOW;
    const attempts: Attempt[] = [
      {
        ...makeAttempt({ correct: false, timestamp: t0 }),
        exerciseId: undefined,
      },
      {
        ...makeAttempt({ correct: true, timestamp: t0 + 30_000 }),
        exerciseId: undefined,
      },
    ];

    const [item] = calculateItemMastery(attempts, t0 + 30_000);
    expect(item.sessionsCount).toBe(1); // Agrupados pela proximidade temporal
    expect(item.recoveredAfterRetry).toBe(1);
  });
});
