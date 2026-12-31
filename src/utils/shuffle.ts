// Fisher-Yates shuffle (imutável)
export function shuffle<T>(array: T[]): T[] {
  if (array.length === 0) return [];
  const result = [...array];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result as T[];
}
