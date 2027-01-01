/**
 * Shuffle Utility
 * Fisher-Yates shuffle implementation
 */

/**
 * Shuffle an array using Fisher-Yates algorithm
 * Returns a new shuffled array without mutating the original
 */
export function shuffle<T>(array: T[]): T[] {
  const result = [...array];
  let currentIndex = result.length;
  let temporaryValue: T;
  let randomIndex: number;

  // While there remain elements to shuffle
  while (currentIndex !== 0) {
    // Pick a remaining element
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex -= 1;

    // Swap it with the current element
    temporaryValue = result[currentIndex]!;
    result[currentIndex] = result[randomIndex]!;
    result[randomIndex] = temporaryValue;
  }

  return result;
}

/**
 * Shuffle and take first N elements
 */
export function shuffleAndTake<T>(array: T[], count: number): T[] {
  return shuffle(array).slice(0, Math.min(count, array.length));
}

/**
 * Create a shuffled range of numbers [0, 1, 2, ..., count-1]
 */
export function shuffledRange(count: number): number[] {
  const array = Array.from({ length: count }, (_, i) => i);
  return shuffle(array);
}

/**
 * Generate random integer between min and max (inclusive)
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Random sample from array (without replacement)
 */
export function randomSample<T>(array: T[], sampleSize: number): T[] {
  if (sampleSize >= array.length) {
    return shuffle([...array]);
  }

  const indices = shuffledRange(array.length);
  const result: T[] = [];

  for (let i = 0; i < sampleSize; i++) {
    result.push(array[indices[i]!]!);
  }

  return result;
}

/**
 * Weighted random selection
 */
export function weightedRandom<T>(items: Array<{ item: T; weight: number }>): T {
  const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
  let random = Math.random() * totalWeight;

  for (const { item, weight } of items) {
    if (random < weight) {
      return item;
    }
    random -= weight;
  }

  return items[items.length - 1]!.item;
}