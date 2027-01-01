/**
 * Curriculum Engine
 * Manages progression through pronunciation units, unlocks, and lesson planning
 */

import { UNITS, getUnitUnlockStatus, UNIT_MASTERY_THRESHOLD } from '../data/units';
import type { LearningUnit, LessonInfo } from '../data/units';
import type { Phoneme } from '../types/phoneme';
import { PHONEMES } from '../data/phonemes';

export interface CurriculumState {
  currentUnitId: string;
  completedUnits: string[];
  unlockedUnits: string[];
  masteredPhonemes: string[];
  nextLessonId: string;
}

export interface LessonRecommendation {
  lessonId: string;
  type: 'review' | 'new';
  priority: number;
  urgency: 'high' | 'medium' | 'low';
}

/**
 * Get all phonemes sorted by difficulty and priority
 */
export function getOrderedPhonemes(): Phoneme[] {
  const order = ['vowel_a_short', 'vowel_e_short', 'consonant_p', 'consonant_b',
                 'vowel_a_long', 'vowel_i_long', 'diphthong_ai', 'diphthong_au',
                 'phoneme_oe_short', 'phoneme_y_short', 'phoneme_oe_long', 'phoneme_y_long',
                 'consonant_s', 'consonant_f', 'consonant_pf', 'consonant_sch',
                 'consonant_l', 'consonant_n', 'consonant_m', 'consonant_r'];

  return order.map(id => PHONEMES.find(p => p.id === id)).filter(Boolean) as Phoneme[];
}

/**
 * Get phonemes for a specific unit
 */
export function getPhonemesForUnit(unitId: string): Phoneme[] {
  const unit = UNITS.find(u => u.id === unitId);
  if (!unit) return [];

  return unit.phonemesFocus.includes('all')
    ? PHONEMES
    : PHONEMES.filter(p => unit.phonemesFocus.includes(p.id));
}

/**
 * Get ordered lessons for a unit
 */
export function getLessonsForUnit(unitId: string): LessonInfo[] {
  const unit = UNITS.find(u => u.id === unitId);
  return unit ? unit.lessons : [];
}

/**
 * Get next lesson to study based on progress
 */
export function getNextLesson(
  curriculumState: CurriculumState,
  dueItems: string[] = []
): LessonRecommendation | null {
  // Check for review items first
  if (dueItems.length > 0) {
    return {
      lessonId: `review-${dueItems[0]}`,
      type: 'review',
      priority: 3,
      urgency: 'high'
    };
  }

  // Get current unit
  const currentUnit = UNITS.find(u => u.id === curriculumState.currentUnitId);
  if (!currentUnit) return null;

  // Get completed lessons in current unit
  const completedLessons = new Set<string>();
  for (const lesson of currentUnit.lessons) {
    if (curriculumState.completedUnits.includes(lesson.id)) {
      completedLessons.add(lesson.id);
    }
  }

  // Find next incomplete lesson
  const nextLesson = currentUnit.lessons.find(l => !completedLessons.has(l.id));
  if (nextLesson) {
    return {
      lessonId: nextLesson.id,
      type: 'new',
      priority: getNextLessonPriority(nextLesson),
      urgency: calculateLessonUrgency(nextLesson, curriculumState.masteredPhonemes)
    };
  }

  // Current unit complete, unlock next
  if (getUnitUnlockStatus(currentUnit.order + 1, curriculumState.completedUnits)) {
    const nextUnit = UNITS.find(u => u.order === currentUnit.order + 1);
    if (nextUnit) {
      return {
        lessonId: nextUnit.lessons[0].id,
        type: 'new',
        priority: 2,
        urgency: 'medium'
      };
    }
  }

  return null;
}

function getNextLessonPriority(lesson: LessonInfo): number {
  const priorityMap: Record<string, number> = {
    'phoneme-intro': 3,
    'minimal-pair': 2,
    'production': 1,
    'review': 4
  };
  return priorityMap[lesson.type] ?? 1;
}

function calculateLessonUrgency(
  lesson: LessonInfo,
  masteredPhonemes: string[]
): 'high' | 'medium' | 'low' {
  const unmasteredCount = lesson.phonemesCovered.filter(p => !masteredPhonemes.includes(p)).length;

  if (unmasteredCount > lesson.phonemesCovered.length / 2) {
    return 'high';
  } else if (unmasteredCount > 0) {
    return 'medium';
  }
  return 'low';
}

/**
 * Calculate unit completion percentage
 */
export function getUnitCompletion(unitId: string, completedLessons: string[]): number {
  const unit = UNITS.find(u => u.id === unitId);
  if (!unit) return 0;

  const completed = unit.lessons.filter(l => completedLessons.includes(l.id)).length;
  return (completed / unit.lessons.length) * 100;
}

/**
 * Check if unit is mastered (progress > threshold)
 */
export function isUnitMastered(unitId: string, completedLessons: string[]): boolean {
  return getUnitCompletion(unitId, completedLessons) >= UNIT_MASTERY_THRESHOLD;
}

/**
 * Get initial curriculum state
 */
export function getInitialCurriculumState(): CurriculumState {
  const firstUnit = UNITS[0];
  return {
    currentUnitId: firstUnit.id,
    completedUnits: [],
    unlockedUnits: [firstUnit.id],
    masteredPhonemes: [],
    nextLessonId: firstUnit.lessons[0].id
  };
}

/**
 * Update curriculum state after lesson completion
 */
export function updateCurriculumState(
  state: CurriculumState,
  lessonId: string,
  masteryScore: number,
  phonemesMastered: string[]
): CurriculumState {
  const newState = { ...state };

  // Add to mastered phonemes
  newState.masteredPhonemes = [...new Set([...state.masteredPhonemes, ...phonemesMastered])];

  // Check if lesson was passed
  if (masteryScore >= 70) {
    // Find which unit this lesson belongs to
    for (const unit of UNITS) {
      const lesson = unit.lessons.find(l => l.id === lessonId);
      if (lesson && !state.completedUnits.includes(lessonId)) {
        newState.completedUnits = [...state.completedUnits, lessonId];

        // Check if unit is complete
        if (isUnitMastered(unit.id, state.completedUnits)) {
          if (!state.completedUnits.includes(unit.id)) {
            newState.completedUnits.push(unit.id);
            newState.unlockedUnits.push(unit.id);
          }

          // Unlock next unit
          const nextUnit = UNITS.find(u => u.order === unit.order + 1);
          if (nextUnit && !newState.unlockedUnits.includes(nextUnit.id)) {
            newState.unlockedUnits.push(nextUnit.id);
            newState.currentUnitId = nextUnit.id;
            newState.nextLessonId = nextUnit.lessons[0].id;
          }
        }
        break;
      }
    }
  }

  return newState;
}

export { UNITS };
export type { LearningUnit, LessonInfo };