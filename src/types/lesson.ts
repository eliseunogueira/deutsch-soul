// src/types/lesson.ts

export type Register = 'formal' | 'informal' | 'neutral';
export type Skill =
  | 'vocabulary'
  | 'grammar'
  | 'pronunciation'
  | 'listening'
  | 'production'
  | 'usage'
  | 'recall';

export interface AudioConfig {
  fileUrl?: string;
  tts?: {
    enabled: boolean;
    text?: string;
    lang?: string;
    rate?: number;
    voiceName?: string;
  };
}

export type GermanGender = 'masculine' | 'feminine' | 'neuter' | 'plural';

export interface LearningItem {
  id: string;
  category: string;
  skill: Skill;
  register: Register;
  german: string;
  portuguese: string;
  pronunciationApproximation: string;
  ipa: string;
  audio: AudioConfig;
  context: string;
  vocabularyNotes?: string;
  grammarNotes?: string;
  usageNotes?: string;
  genderStyle?: GermanGender; // Optional: der/die/das styling indicator
}

// Exercícios com schema flexível mas tipado
export type ExerciseType =
  | 'listening_recognition'
  | 'translation_production'
  | 'context_matching'
  | 'sentence_building'
  | 'error_correction'
  | 'recall'
  | 'speaking_repeat'
  | 'speaking_answer';

export interface BaseExercise {
  id: string;
  type: ExerciseType;
  prompt: string;
  skillTested: Skill;
  relatedItemId?: string;
}

export interface RecognitionExercise extends BaseExercise {
  type: 'listening_recognition' | 'context_matching' | 'error_correction';
  audioItemId?: string; // Apenas para listening
  options: string[];
  correctAnswer: string;
}

export interface ProductionExercise extends BaseExercise {
  type: 'translation_production' | 'recall';
  correctAnswer: string;
  acceptableAnswers?: string[];
}

export interface SentenceBuildingExercise extends BaseExercise {
  type: 'sentence_building';
  words: string[]; // Todas com a capitalização correta para evitar confusão
  correctOrder: string[];
}

export interface SpeakingRepeatExercise extends BaseExercise {
  type: 'speaking_repeat';
  prompt: string;
  targetText: string;
  acceptableVariants?: string[];
  audioItemId?: string;
  skillTested: 'pronunciation';
  relatedItemId: string;
}

export interface SpeakingAnswerExercise extends BaseExercise {
  type: 'speaking_answer';
  prompt: string;
  expectedKeywords: string[];
  acceptablePatterns?: string[];
  skillTested: 'production';
  relatedItemIds: string[];
}

export type Exercise =
  | RecognitionExercise
  | ProductionExercise
  | SentenceBuildingExercise
  | SpeakingRepeatExercise
  | SpeakingAnswerExercise;

export interface ReviewItem {
  id: string;
  type: 'active_recall' | 'spaced_repetition';
  prompt: string;
  expectedAnswer: string;
  relatedItemId: string;
}

export interface Lesson {
  lessonId: string;
  phase: number;
  title: string;
  objective: string;
  context: string;
  items: LearningItem[];
  exercises: Exercise[];
  reviewItems: ReviewItem[];
  metadata: {
    estimatedDurationMinutes: number;
    difficultyLevel: string;
    prerequisiteLessons: string[];
    nextLessons: string[];
    categories: string[];
    skillsTrained: Skill[];
  };
}
