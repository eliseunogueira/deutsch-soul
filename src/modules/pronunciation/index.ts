/**
 * Pronunciation Lab Module
 * German phonetic training system with IPA reference, minimal pair exercises,
 * recording/comparison features, and spaced repetition
 */

// Types
export type { Phoneme, PhonemeCategory, DifficultyLevel, Articulation, PhonemeExample } from './types/phoneme';
export { type MinimalPairSet } from './data/minimalPairs';
export type { ExerciseType, PerceptionExerciseType, ListeningExercise, ProductionExercise, ContextMatchingExercise, ContextOption, ErrorCorrectionExercise, RecallExercise, ABXTest, SameDiffTest, OddOneOutTest, PerceptionTest, ErrorType } from './types/exercises';
export type { PhonemeProgress, UnitProgress, SpacedRepetitionState, ReviewGrade, MasteryScore, AudioComparisonResult } from './types/progress';
export type { AudioManifestEntry } from './engine/audioEngine';

// Data
export { PHONEMES } from './data/phonemes';
export { MINIMAL_PAIRS } from './data/minimalPairs';
export { UNITS } from './data/units';
export { AUDIO_MANIFEST } from './data/audioManifest';
export {
  LISTENING_EXERCISES,
  PRODUCTION_EXERCISES,
  CONTEXT_EXERCISES,
  ERROR_CORRECTION_EXERCISES,
  RECALL_EXERCISES,
  getListeningExercises,
  getProductionExercises,
  getContextExercises,
  getErrorCorrectionExercises,
  getRecallExercises
} from './data/exercises';

// Engine
export { sm2, mapToSM2Grade, calculateMastery, isReadyForReview, getItemsDue, recommendReviewCount } from './engine/spacedRepetition';
export { getOrderedPhonemes, getPhonemesForUnit, getLessonsForUnit, getNextLesson, getUnitCompletion, isUnitMastered } from './engine/curriculumEngine';
export { generateABXTest, generateSameDiffTest, generateOddOneOutTest, getPerceptionTestsForPhonemes, getMinimalPairsForPhoneme, calculateDiscriminationAccuracy } from './engine/perceptionEngine';
export { PronunciationAudioEngine, compareAudio, synthesizeSpeech, getAvailableVoices, findGermanVoice } from './engine/audioEngine';
export { PronunciationRecordingEngine, isRecordingSupported, isSpeechRecognitionSupported, getSupportedMimeTypes } from './engine/recordingEngine';

// Hooks
export { usePronunciationProgress, usePhonemeProgress, useUnitProgress } from './hooks/usePronunciationProgress';
export { useAudioPlayback, useSpeechVoices } from './hooks/useAudioPlayback';
export { useRecording, useRecordingState, useRecordingSupport } from './hooks/useRecording';
export { useSpacedRepetition, useItemSchedule, useNextReviewDate } from './hooks/useSpacedRepetition';

// Utils
export { formatDuration, formatTime, calculateRMS, findPeaks, normalizeAudioData, waitForAudio, preloadAudio } from './utils/audioUtils';
export { cleanIPA, isVowel, isDiphthong, getPhonemeByIPA, getPhonemesByCategory, getPhonemesByDifficulty, germanToIPA, getAllGermanIPA, getIPAInfo } from './utils/ipaUtils';
export { shuffle, shuffleAndTake, shuffledRange, randomInt, randomSample, weightedRandom } from './utils/shuffle';

// Main hook
export { usePronunciationLab } from './hooks/usePronunciationLab';