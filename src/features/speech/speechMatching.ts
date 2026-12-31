// src/features/speech/speechMatching.ts
// Speech matching utilities for German: normalize, repeat matching, answer matching

/**
 * Normalize German text for comparison.
 * Handles: case, punctuation, ß/ss, ä/ae, ö/oe, ü/ue, extra whitespace
 */
export function normalizeGerman(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/ß/g, 'ss')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/[.,!?;:]+$/, '')
    .replace(/\s+/g, ' ');
}

/**
 * Check if recognized text matches expected text for repeat exercises.
 * Uses normalized comparison.
 */
export function matchRepeat(expected: string, recognized: string): boolean {
  return normalizeGerman(expected) === normalizeGerman(recognized);
}

/**
 * Check if recognized text contains any of the expected keywords for answer exercises.
 * Order-insensitive, uses normalized comparison.
 * At least one keyword must be present for a valid answer.
 */
export function matchAnswer(keywords: string[], recognized: string): boolean {
  const normalizedRecognized = normalizeGerman(recognized);
  return keywords.some((keyword) => normalizedRecognized.includes(normalizeGerman(keyword)));
}

/**
 * Check if recognized text matches any of the acceptable patterns.
 * Used as fallback for answer exercises with full phrase patterns.
 */
export function matchPatterns(patterns: string[], recognized: string): boolean {
  const normalizedRecognized = normalizeGerman(recognized);
  return patterns.some((pattern) => normalizedRecognized === normalizeGerman(pattern));
}