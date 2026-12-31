// src/utils/shuffle.test.ts
import { describe, it, expect } from 'vitest';
import { shuffle } from './shuffle';

describe('shuffle', () => {
  it('returns same elements', () => {
    const input = [1, 2, 3, 4, 5];
    const result = shuffle(input);
    expect(result.sort()).toEqual(input.sort());
  });

  it('produces different order (probabilistic)', () => {
    const input = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const results = new Set<string>();

    for (let i = 0; i < 100; i++) {
      results.add(shuffle([...input]).join(','));
    }

    // With 100 shuffles of 10 elements, we should see multiple different orders
    expect(results.size).toBeGreaterThan(1);
  });

  it('does not mutate input', () => {
    const input = [1, 2, 3];
    const inputCopy = [...input];
    shuffle(input);
    expect(input).toEqual(inputCopy);
  });

  it('handles empty array', () => {
    expect(shuffle([])).toEqual([]);
  });

  it('handles single element', () => {
    expect(shuffle([42])).toEqual([42]);
  });

  it('handles duplicate elements', () => {
    const input = ['a', 'a', 'b', 'b'];
    const result = shuffle(input);
    expect(result.sort()).toEqual(input.sort());
  });

  it('preserves object references', () => {
    const obj1 = { id: 1 };
    const obj2 = { id: 2 };
    const input = [obj1, obj2];
    const result = shuffle(input);
    expect(result).toContain(obj1);
    expect(result).toContain(obj2);
  });
});