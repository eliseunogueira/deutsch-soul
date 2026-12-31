// src/features/learning/masteryCalculator.ts
import type { Attempt } from './useLessonProgress';

const SESSION_GAP_MS = 2 * 60 * 60 * 1000; // 2 horas = nova sessão

export interface ItemMastery {
  relatedItemId: string;
  totalAttempts: number;
  firstTryCorrect: number;
  recoveredAfterRetry: number;
  masteryScore: number;
  lastAttempt: number;
  needsReview: boolean;
  sessionsCount: number;
}

function groupIntoSessions(attempts: Attempt[]): Attempt[][] {
  const sorted = [...attempts].sort((a, b) => a.timestamp - b.timestamp);
  const sessions: Attempt[][] = [];
  let currentSession: Attempt[] = [];
  let lastExerciseId: string | undefined;
  let lastTimestamp = 0;

  for (const attempt of sorted) {
    const isNewSession =
      currentSession.length === 0 ||
      attempt.exerciseId !== lastExerciseId ||
      attempt.timestamp - lastTimestamp > SESSION_GAP_MS;

    if (isNewSession && currentSession.length > 0) {
      sessions.push(currentSession);
      currentSession = [];
    }

    currentSession.push(attempt);
    lastExerciseId = attempt.exerciseId;
    lastTimestamp = attempt.timestamp;
  }

  if (currentSession.length > 0) sessions.push(currentSession);
  return sessions;
}

export function calculateItemMastery(
  attempts: Attempt[],
  now: number = Date.now(),
): ItemMastery[] {
  const grouped = new Map<string, Attempt[]>();

  attempts.forEach((attempt) => {
    if (!attempt.relatedItemId) return;
    const key = attempt.relatedItemId;
    if (!grouped.has(key)) grouped.set(key, []);
    grouped.get(key)!.push(attempt);
  });

  const result: ItemMastery[] = [];

  grouped.forEach((itemAttempts, relatedItemId) => {
    const sessions = groupIntoSessions(itemAttempts);

    let firstTryCorrect = 0;
    let recoveredAfterRetry = 0;
    let totalAttempts = 0;

    for (const session of sessions) {
      let hasErrorInSession = false;

      for (const attempt of session) {
        totalAttempts++;
        if (attempt.correct) {
          if (!hasErrorInSession) {
            firstTryCorrect++;
          } else {
            recoveredAfterRetry++;
          }
        } else {
          hasErrorInSession = true;
        }
      }
    }

    const weightedScore =
      totalAttempts === 0
        ? 0
        : (firstTryCorrect * 1.0 + recoveredAfterRetry * 0.6) / totalAttempts;
    const masteryScore = Math.round(weightedScore * 100);

    const allSorted = [...itemAttempts].sort(
      (a, b) => a.timestamp - b.timestamp,
    );
    const lastAttempt = allSorted[allSorted.length - 1].timestamp;

    const sevenDaysAgo = now - 7 * 24 * 60 * 60 * 1000;
    const needsReview = masteryScore < 70 || lastAttempt < sevenDaysAgo;

    result.push({
      relatedItemId,
      totalAttempts,
      firstTryCorrect,
      recoveredAfterRetry,
      masteryScore,
      lastAttempt,
      needsReview,
      sessionsCount: sessions.length,
    });
  });

  return result;
}
