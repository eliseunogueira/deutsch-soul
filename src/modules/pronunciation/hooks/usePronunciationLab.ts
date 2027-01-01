/**
 * usePronunciationLab Hook
 * Main hook that combines all pronunciation lab functionality
 */

import { useMemo } from 'react';
import { usePronunciationProgress } from './usePronunciationProgress';
import { useAudioPlayback } from './useAudioPlayback';
import { useRecording } from './useRecording';
import { useSpacedRepetition } from './useSpacedRepetition';
import { PHONEMES, MINIMAL_PAIRS, UNITS } from '../index';
import { getPhonemesForUnit } from '../engine/curriculumEngine';

export interface PronunciationLabState {
  // Phonemes
  phonemes: typeof PHONEMES;
  getPhoneme: (id: string) => (typeof PHONEMES)[0] | undefined;

  // Units
  units: typeof UNITS;
  getUnit: (id: string) => (typeof UNITS)[0] | undefined;

  // Current lesson
  currentLessonId: string;
  currentLesson: {
    id: string;
    title: string;
    phonemes: string[];
  } | null;

  // Progress
  duePhonemes: string[];
  dueUnits: string[];
  masteredPhonemes: string[];

  // Audio
  isPlaying: boolean;
  playPhoneme: (phonemeId: string) => Promise<void>;
  stopAll: () => void;

  // Recording
  isRecording: boolean;
  startRecording: () => Promise<void>;
  stopRecording: () => Promise<void>;

  // Review
  recordReview: (itemId: string, grade: number, timeSpentSeconds: number) => void;
}

export function usePronunciationLab() {
  const progress = usePronunciationProgress();
  const audio = useAudioPlayback();
  const recording = useRecording();
  const sr = useSpacedRepetition();

  // Get phoneme by ID
  const getPhoneme = (id: string) => PHONEMES.find(p => p.id === id);

  // Get unit by ID
  const getUnit = (id: string) => UNITS.find(u => u.id === id);

  // Get current lesson
  const currentLessonId = progress.nextLessonId;
  const currentLesson = useMemo(() => {
    for (const unit of UNITS) {
      if (unit.lessons.some(l => l.id === currentLessonId)) {
        const lesson = unit.lessons.find(l => l.id === currentLessonId);
        if (lesson) {
          return {
            id: lesson.id,
            title: lesson.title,
            phonemes: lesson.phonemesCovered
          };
        }
      }
    }
    return null;
  }, [currentLessonId]);

  // Due items
  const duePhonemes = sr.dueItems.filter(id => id.startsWith('phoneme-') || PHONEMES.some(p => p.id === id));

  // Play phoneme
  const playPhoneme = async (phonemeId: string) => {
    const phoneme = getPhoneme(phonemeId);
    if (phoneme && phoneme.germanSpelling) {
      await audio.speak(phoneme.germanSpelling, 'de-DE');
    }
  };

  // Record review
  const recordReview = (itemId: string, grade: number, timeSpentSeconds: number) => {
    const isPhoneme = PHONEMES.some(p => p.id === itemId);
    if (isPhoneme) {
      progress.recordPhonemeReview(itemId, grade as 0 | 3 | 4 | 5, timeSpentSeconds);
    }
  };

  return {
    // Data
    phonemes: PHONEMES,
    getPhoneme,
    units: UNITS,
    getUnit,

    // Current lesson
    currentLessonId,
    currentLesson,

    // Progress
    duePhonemes,
    dueUnits: sr.dueItems.filter(id => UNITS.some(u => u.id === id)),
    masteredPhonemes: progress.masteredPhonemes,

    // Audio
    isPlaying: audio.isPlaying,
    playPhoneme,
    stopAll: audio.stop,

    // Recording
    isRecording: recording.isRecording,
    startRecording: recording.start,
    stopRecording: recording.stop,

    // Review
    recordReview,

    // Raw access to underlying hooks
    _progress: progress,
    _audio: audio,
    _recording: recording,
    _sr: sr
  };
}

/**
 * Hook for a specific phoneme view
 */
export function usePhonemeView(phonemeId: string) {
  const lab = usePronunciationLab();
  const phoneme = lab.getPhoneme(phonemeId);
  const progress = lab._progress.getPhonemeProgress(phonemeId);

  if (!phoneme) {
    return { lab, phoneme: undefined, progress: undefined };
  }

  return {
    lab,
    phoneme,
    progress: progress || {
      recognitionAccuracy: 0,
      productionScore: 0,
      perceptionTestsPassed: 0,
      totalPerceptionTests: 0,
      scheduledDate: 0,
      easeFactor: 2.5,
      interval: 0,
      repetitions: 0,
      lastReviewDate: 0
    }
  };
}

/**
 * Hook for unit view
 */
export function useUnitView(unitId: string) {
  const lab = usePronunciationLab();
  const unit = lab.getUnit(unitId);
  const phonemes = unit ? getPhonemesForUnit(unitId) : [];
  const progress = lab._progress.phonemes;

  if (!unit) {
    return { lab, unit: undefined, phonemes: [], progress: undefined };
  }

  const completion = unit.lessons.filter(l =>
    lab._progress.masteredPhonemes.some(prId => prId === l.phonemesCovered.find(() => true))
  ).length / unit.lessons.length;

  return {
    lab,
    unit,
    phonemes,
    progress: {
      completedLessons: completion,
      totalLessons: unit.lessons.length,
      masteredPhonemes: phonemes.filter(p =>
        progress[p.id]?.recognitionAccuracy >= 70
      ),
      masteryPercentage: completion * 100
    }
  };
}