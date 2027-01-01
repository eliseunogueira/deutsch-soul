/**
 * SM-2 Spaced Repetition Algorithm Implementation
 * Based on SuperMemo 2 algorithm for optimal memory retention
 */

export type ReviewGrade = 0 | 3 | 4 | 5;

export interface SM2Result {
  interval: number;
  easeFactor: number;
  repetitions: number;
  scheduledDate: number;
}

/**
 * Map human-readable grades to SM-2 grades
 * - Easy (5): Perfect recall with little effort
 * - Good (4): Correct recall with some difficulty
 * - Hard (3): Correct but with significant effort/mistakes
 * - Again (0): Failed to recall
 */
export function mapToSM2Grade(grade: string): ReviewGrade {
  const mapping: Record<string, ReviewGrade> = {
    'easy': 5,
    'good': 4,
    'hard': 3,
    'again': 0,
    'perfect': 5,
    'correct': 4,
    'difficult': 3,
    'failed': 0
  };
  return mapping[grade.toLowerCase()] ?? 4;
}

/**
 * Calculate next review date using SM-2 algorithm
 */
export function sm2(
  grade: ReviewGrade,
  previousInterval: number = 0,
  previousEaseFactor: number = 2.5,
  repetitions: number = 0,
  timeElapsedSeconds: number = 0
): SM2Result {
  let newEaseFactor = previousEaseFactor + (0.1 - (5 - grade) * (0.08 + (5 - grade) * 0.02));

  if (newEaseFactor < 1.3) {
    newEaseFactor = 1.3;
  }

  let newInterval: number;

  if (grade === 0) {
    // Failed - reset repetitions
    newInterval = 1;
    repetitions = 0;
  } else {
    if (repetitions === 0) {
      newInterval = 1;
    } else if (repetitions === 1) {
      newInterval = 6;
    } else {
      newInterval = Math.round(previousInterval * previousEaseFactor);
    }
    repetitions += 1;
  }

  const now = Date.now();
  const scheduledDate = now + (newInterval * 24 * 60 * 60 * 1000);

  return {
    interval: newInterval,
    easeFactor: newEaseFactor,
    repetitions,
    scheduledDate
  };
}

/**
 * Calculate mastery percentage based on recent reviews
 * Each grade (0-5) maps to percentage: 0=0%, 3=60%, 4=80%, 5=100%
 */
export function calculateMastery(recentGrades: ReviewGrade[]): number {
  if (recentGrades.length === 0) return 0;

  const gradeToPercent: Record<ReviewGrade, number> = {
    0: 0,
    3: 60,
    4: 80,
    5: 100
  };

  const weightedSum = recentGrades.reduce((sum, grade) => {
    return sum + gradeToPercent[grade];
  }, 0 as number);

  return weightedSum / recentGrades.length;
}

/**
 * Check if an item is ready for review
 */
export function isReadyForReview(scheduledDate: number): boolean {
  return Date.now() >= scheduledDate;
}

/**
 * Get items due for review from a collection
 */
export function getItemsDue<T extends { scheduledDate: number }>(
  items: T[]
): T[] {
  return items.filter(item => isReadyForReview(item.scheduledDate));
}

/**
 * Recommend review quantity based on available items and time constraints
 */
export function recommendReviewCount(
  availableItems: number,
  maxItems: number = 30,
  availableTimeMinutes: number = 20
): number {
  // Conservative estimate: 45 seconds per item average
  const timeBasedLimit = Math.floor((availableTimeMinutes * 60) / 45);
  return Math.min(availableItems, maxItems, timeBasedLimit);
}