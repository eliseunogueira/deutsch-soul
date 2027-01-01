/**
 * German Phoneme Type Definitions
 * International Phonetic Alphabet (IPA) representation for German phonetics
 */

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