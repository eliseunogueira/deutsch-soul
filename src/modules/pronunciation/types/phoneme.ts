/**
 * German Phoneme Type Definitions
 * International Phonetic Alphabet (IPA) representation for German phonetics
 */

// Speech Recognition API types (for browsers that support it)
declare global {
  interface SpeechRecognitionEvent extends Event {
    results: SpeechRecognitionResultList;
    error?: SpeechRecognitionErrorEvent;
  }

  interface SpeechRecognitionErrorEvent extends Event {
    error: 'no-speech' | 'aborted' | 'audio-capture' | 'network' | 'not-allowed' | 'language-not-supported' | 'audio-unavailable';
    message: string;
  }
}

export type PhonemeCategory = 'vowel' | 'diphthong' | 'consonant';

export type DifficultyLevel = 'easy' | 'medium' | 'high' | 'critical';

export interface ArticulationStep {
  description: string;
  visual?: string;
  tip?: string;
}

export interface Articulation {
  tongue?: string;
  tonguePosition?: string;
  lipPosition?: string;
  lips?: string;
  voicing: 'voiced' | 'voiceless';
  aspirated?: boolean;
  jaw?: string;
  airflow?: string;
  steps: ArticulationStep[] | string[];
}

export interface PhonemeExample {
  word: string;
  ipa: string;
  translation: string;
  audioId?: string;
  difficulty?: DifficultyLevel;
}

export interface Phoneme {
  id: string;
  ipa: string;
  germanSpelling?: string;
  orthography?: string[];
  subcategory?: string;
  length?: 'short' | 'long';
  tense?: boolean;
  rounded?: boolean;
  category: PhonemeCategory;
  articulation: Articulation;
  examples: PhonemeExample[];
  minimalPairSets: string[];
  difficulty: DifficultyLevel;
  commonErrorsBR?: string[];
  unitId?: string;
  orderInUnit?: number;
}