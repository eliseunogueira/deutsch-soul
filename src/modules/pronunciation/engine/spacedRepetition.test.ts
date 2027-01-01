import { sm2, mapToSM2Grade, calculateMastery, isReadyForReview, getItemsDue, recommendReviewCount } from './spacedRepetition';
import type { ReviewGrade } from '../types/progress';
import { describe, it, expect, vi } from 'vitest';

describe('spaced repetition algorithms', () => {
  describe('sm2', () => {
    it('returns correct values for grade 5 (perfect)', () => {
      const result = sm2(5 as ReviewGrade, 0, 2.5, 0);
      expect(result.interval).toBeDefined();
      expect(result.interval).toBe(1);
      expect(result.repetitions).toBe(1);
      expect(result.scheduledDate).toBeGreaterThan(Date.now());
    });

    it('increases interval progressively for correct answers', () => {
      let prevInterval = 0;
      let easeFactor = 2.5;
      let repetitions = 0;

      const grades: ReviewGrade[] = [5, 5, 5];
      for (const grade of grades) {
        const result = sm2(grade, prevInterval, easeFactor, repetitions);
        expect(result.interval).toBeGreaterThan(prevInterval);
        prevInterval = result.interval;
        easeFactor = result.easeFactor;
        repetitions = result.repetitions;
      }
    });

    it('resets interval for failed recall (grade 0)', () => {
      const result = sm2(0, 10, 2.5, 5);
      expect(result.interval).toBe(1);
      expect(result.repetitions).toBe(0);
    });

    it('decreases ease factor for harder grades', () => {
      const easyResult = sm2(5, 5, 2.5, 1);
      const hardResult = sm2(3, 5, 2.5, 1);
      expect(hardResult.easeFactor).toBeLessThan(easyResult.easeFactor);
    });

    it('minimum ease factor is 1.3', () => {
      const result = sm2(0, 0, 1.1, 0);
      expect(result.easeFactor).toBeGreaterThanOrEqual(1.3);
    });
  });

  describe('mapToSM2Grade', () => {
    it('maps grades correctly', () => {
      expect(mapToSM2Grade('easy')).toBe(5);
      expect(mapToSM2Grade('good')).toBe(4);
      expect(mapToSM2Grade('hard')).toBe(3);
      expect(mapToSM2Grade('again')).toBe(0);
    });

    it('handles case insensitivity', () => {
      expect(mapToSM2Grade('EASY')).toBe(5);
      expect(mapToSM2Grade('Good')).toBe(4);
    });

    it('defaults to 4 for unknown grades', () => {
      expect(mapToSM2Grade('unknown')).toBe(4);
    });
  });

  describe('calculateMastery', () => {
    it('returns 0 for empty array', () => {
      expect(calculateMastery([])).toBe(0);
    });

    it('calculates correct percentage for all grades', () => {
      expect(calculateMastery([5, 5, 5, 5, 5])).toBe(100);
      expect(calculateMastery([0, 0, 0, 0, 0])).toBe(0);
      expect(calculateMastery([3, 4, 5])).toBeCloseTo(80); // (60 + 80 + 100) / 3 = 80
    });
  });

  describe('isReadyForReview', () => {
    it('returns true for past dates', () => {
      const pastDate = Date.now() - 1000;
      expect(isReadyForReview(pastDate)).toBe(true);
    });

    it('returns false for future dates', () => {
      const futureDate = Date.now() + 100000;
      expect(isReadyForReview(futureDate)).toBe(false);
    });

    it('returns true for current time', () => {
      expect(isReadyForReview(Date.now())).toBe(true);
    });
  });

  describe('getItemsDue', () => {
    it('filters items by due date', () => {
      const items = [
        { id: 'a', scheduledDate: Date.now() - 1000, value: 1 },
        { id: 'b', scheduledDate: Date.now() + 100000, value: 2 },
        { id: 'c', scheduledDate: Date.now(), value: 3 },
      ];
      const due = getItemsDue(items);
      expect(due).toHaveLength(2);
      expect(due.map(i => i.id)).toEqual(['a', 'c']);
    });

    it('returns empty array when no items due', () => {
      const items = [
        { id: 'a', scheduledDate: Date.now() + 1000, value: 1 },
      ];
      expect(getItemsDue(items)).toHaveLength(0);
    });
  });

  describe('recommendReviewCount', () => {
    it('limits by time constraint', () => {
      const count = recommendReviewCount(100, 30, 20);
      // 20 min * 60 / 45 sec = ~26 items max by time
      expect(count).toBeLessThanOrEqual(30);
    });

    it('limits by available items', () => {
      const count = recommendReviewCount(5, 30, 60);
      expect(count).toBe(5);
    });

    it('uses default max of 30', () => {
      const count = recommendReviewCount(100);
      expect(count).toBeLessThanOrEqual(30);
    });
  });
});