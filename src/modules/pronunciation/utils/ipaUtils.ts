/**
 * IPA Utilities
 * Helper functions for International Phonetic Alphabet processing
 */

import type { Phoneme } from '../types/phoneme';
import { PHONEMES } from '../data/phonemes';

export interface IPAInfo {
  symbol: string;
  description: string;
  category: string;
  exampleWords: Array<{ word: string; ipa: string; portuguese: string }>;
}

// ARPABET to IPA mapping for German
const ARPABET_TO_IPA: Record<string, string> = {
  // Vowels
  'A': 'a',
  'AA': 'aː',
  'E': 'ɛ',
  'EH': 'ɛ',
  'AE': 'ɛ',
  'IH': 'ɪ',
  'I': 'iː',
  'EY': 'aɪ̯',
  'OW': 'oʊ',
  'AU': 'aʊ̯',
  'OY': 'ɔʏ̯',
  'UH': 'ʊ',
  'U': 'uː',
  'OR': 'ɔʁ',

  // Consonants
  'P': 'p',
  'B': 'b',
  'T': 't',
  'D': 'd',
  'K': 'k',
  'G': 'ɡ',
  'CH': 'ç', // after front vowels
  'KH': 'x', // after back vowels
  'F': 'f',
  'V': 'v',
  'S': 's',
  'Z': 'z',
  'SH': 'ʃ',
  'ZH': 'ʒ',
  'J': 'j',
  'L': 'l',
  'N': 'n',
  'M': 'm',
  'R': 'ʁ',
  'NG': 'ŋ',
  'PF': 'pf',
  'TS': 'ts',
  'DS': 'ds'
};

/**
 * Clean IPA string for display
 * Removes extra notation and normalizes
 */
export function cleanIPA(ipa: string): string {
  return ipa
    .replace(/\[/g, '')
    .replace(/\]/g, '')
    .replace(/◌/g, '')
    .trim();
}

/**
 * Check if IPA symbol is a vowel
 */
export function isVowel(ipa: string): boolean {
  const vowels = ['a', 'ɛ', 'ɪ', 'iː', 'eː', 'øː', 'yː', 'oː', 'uː', 'aː', 'ɔ', 'ʊ', 'ɔʏ̯', 'aʊ̯', 'aɪ̯'];
  const clean = cleanIPA(ipa);
  return vowels.some(v => clean.includes(v));
}

/**
 * Check if IPA symbol is a diphthong
 */
export function isDiphthong(ipa: string): boolean {
  return ipa.includes('ʊ̯') || ipa.includes('ɔʏ̯') || ipa.includes('aʊ̯') || ipa.includes('aɪ̯');
}

/**
 * Get phoneme by IPA
 */
export function getPhonemeByIPA(ipa: string): Phoneme | undefined {
  const clean = cleanIPA(ipa);
  return PHONEMES.find(p => cleanIPA(p.ipa) === clean);
}

/**
 * Get phonemes by category
 */
export function getPhonemesByCategory(category: 'vowel' | 'diphthong' | 'consonant'): Phoneme[] {
  return PHONEMES.filter(p => p.category === category);
}

/**
 * Get phonemes by difficulty
 */
export function getPhonemesByDifficulty(difficulty: 'easy' | 'medium' | 'high' | 'critical'): Phoneme[] {
  return PHONEMES.filter(p => p.difficulty === difficulty);
}

/**
 * Convert German spelling to IPA (simplified)
 */
export function germanToIPA(word: string): string {
  // Simplified mapping - would need expansion for production use
  const mapping: Record<string, string> = {
    'a': 'a',
    'ä': 'ɛ',
    'e': 'e',
    'i': 'ɪ',
    'o': 'o',
    'ö': 'ø',
    'u': 'u',
    'ü': 'y',
    'b': 'b',
    'c': 'ts',
    'd': 'd',
    'f': 'f',
    'g': 'ɡ',
    'h': 'h',
    'j': 'j',
    'k': 'k',
    'l': 'l',
    'm': 'm',
    'n': 'n',
    'p': 'p',
    'q': 'k',
    'r': 'ʁ',
    's': 's',
    'sch': 'ʃ',
    'sh': 'ʃ',
    't': 't',
    'v': 'v',
    'w': 'v',
    'x': 'ks',
    'z': 'ts',
    'utz': 'ʊts',
    'ie': 'iː',
    'eh': 'eː',
    'au': 'aʊ̯',
    'äu': 'ɔʏ̯',
    'eu': 'ɔʏ̯',
    'ng': 'ŋ',
    'pf': 'pf',
    'ts': 'ts',
    'ch': 'ç',
    'st': 'ʃt',
    'sp': 'ʃp',
    'pp': 'pː',
    'tt': 'tː',
    'kk': 'kː',
    'ff': 'fː',
    'ss': 'sː'
  };

  // Apply vowel length rules for long vowels
  const _longVowelPatterns = [
    { pattern: /a(?=[eɪiːɪäëüö])/g, replacement: 'aː' },
    { pattern: /e(?=[eɪiːɪäëüöäuüöoö])/g, replacement: 'eː' },
    { pattern: /i(?=[eɪiːɪäëüöö])/g, replacement: 'iː' },
    { pattern: /o(?=[eɪiːɪäëüöö])/g, replacement: 'oː' },
    { pattern: /u(?=[eɪiːɪäëüööö])/g, replacement: 'uː' }
  ];

  return word.toLowerCase()
    .replace(/ß/g, 's')
    .replace(/[äöü]/g, m => mapping[m] || m);
}

/**
 * Get all IPA symbols used in German
 */
export function getAllGermanIPA(): string[] {
  return Array.from(new Set(PHONEMES.map(p => cleanIPA(p.ipa))));
}

/**
 * Get IPA info for display
 */
export function getIPAInfo(ipa: string): IPAInfo | null {
  const phoneme = getPhonemeByIPA(ipa);
  if (!phoneme) return null;

  const categoryMap: Record<string, string> = {
    'vowel': 'Vogal',
    'diphthong': 'Diftongo',
    'consonant': 'Consoante'
  };

  return {
    symbol: cleanIPA(ipa),
    description: phoneme.germanSpelling || '',
    category: categoryMap[phoneme.category] || phoneme.category,
    exampleWords: phoneme.examples.map(e => ({ word: e.word, ipa: e.word, portuguese: e.translation }))
  };
}

/**
 * Check if IPA string contains a specific phoneme
 */
export function containsPhoneme(ipa: string, phonemeId: string): boolean {
  const phoneme = PHONEMES.find(p => p.id === phonemeId);
  if (!phoneme) return false;
  return ipa.includes(cleanIPA(phoneme.ipa));
}

/**
 * Find common IPA symbols between two transcriptions
 */
export function commonIPASymbols(ipa1: string, ipa2: string): string[] {
  const symbols1 = cleanIPA(ipa1).split(/[\s-]/);
  const symbols2 = cleanIPA(ipa2).split(/[\s-]/);
  return symbols1.filter(s => symbols2.includes(s));
}

/**
 * Export IPA symbol for audio generation
 * Some symbols need adjustment for proper phoneme generation
 */
export function exportIPASymbol(ipa: string): string {
  return cleanIPA(ipa);
}