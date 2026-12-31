// src/features/speech/speechMatching.test.ts
import { describe, it, expect } from 'vitest';
import { normalizeGerman, matchRepeat, matchAnswer, matchPatterns } from './speechMatching';

describe('speechMatching', () => {
  describe('normalizeGerman', () => {
    it('handles basic lowercase and trim', () => {
      expect(normalizeGerman('  HELLO WORLD  ')).toBe('hello world');
    });

    it('handles ß → ss', () => {
      expect(normalizeGerman('Ich heiße Müller')).toBe('ich heisse mueller');
      expect(normalizeGerman('Straße')).toBe('strasse');
    });

    it('handles ä → ae, ö → oe, ü → ue', () => {
      expect(normalizeGerman('Ärger')).toBe('aerger');
      expect(normalizeGerman('Österreich')).toBe('oesterreich');
      expect(normalizeGerman('für')).toBe('fuer');
    });

    it('removes trailing punctuation', () => {
      expect(normalizeGerman('Hallo!')).toBe('hallo');
      expect(normalizeGerman('Wie geht?')).toBe('wie geht');
      expect(normalizeGerman('Tschüss.')).toBe('tschuess');
    });

    it('collapses multiple spaces', () => {
      expect(normalizeGerman('Ich   komme   aus   Brasilien')).toBe('ich komme aus brasilien');
    });

    it('handles combined transformations', () => {
      expect(normalizeGerman('Ich komme aus Brasilien.')).toBe('ich komme aus brasilien');
      expect(normalizeGerman('Wo wohnst du?')).toBe('wo wohnst du');
    });
  });

  describe('matchRepeat', () => {
    it('returns true for exact match after normalization', () => {
      expect(matchRepeat('Ich komme aus Brasilien.', 'ich komme aus brasilien')).toBe(true);
      expect(matchRepeat('Ich heiße Ana', 'ich heisse ana')).toBe(true);
    });

    it('returns false for different text', () => {
      expect(matchRepeat('Ich komme aus Brasilien.', 'ich komme aus deutschland')).toBe(false);
    });

    it('handles punctuation differences', () => {
      expect(matchRepeat('Hallo!', 'hallo')).toBe(true);
      expect(matchRepeat('Tschüss.', 'tschuess')).toBe(true);
    });

    it('handles case differences', () => {
      expect(matchRepeat('ICH KOMME AUS BRASILIEN', 'ich komme aus brasilien')).toBe(true);
    });
  });

  describe('matchAnswer', () => {
    it('returns true when all keywords present (order-insensitive)', () => {
      expect(
        matchAnswer(['ich komme aus', 'brasilien'], 'ich komme aus brasilien')
      ).toBe(true);
      expect(
        matchAnswer(['ich komme aus', 'brasilien'], 'brasilien ich komme aus')
      ).toBe(true);
    });

    it('returns true when keywords embedded in longer text', () => {
      expect(
        matchAnswer(['ich komme aus', 'brasilien'], 'eu venho do brasil ich komme aus brasilien')
      ).toBe(true);
    });

    it('returns false when keyword missing', () => {
      expect(
        matchAnswer(['ich komme aus', 'brasilien'], 'ich bin ana')
      ).toBe(false);
    });

    it('handles normalization on both sides', () => {
      expect(
        matchAnswer(['Ich komme aus', 'Brasilien'], 'ICH KOMME AUS BRASILIEN')
      ).toBe(true);
      expect(
        matchAnswer(['wo wohnst du', 'berlin'], 'Wo wohnst du? Berlin!')
      ).toBe(true);
    });
  });

  describe('matchPatterns', () => {
    it('returns true when recognized matches any pattern exactly', () => {
      expect(
        matchPatterns(['ich lese gern', 'ich mache gern sport'], 'ich lese gern')
      ).toBe(true);
      expect(
        matchPatterns(['ich lese gern', 'ich mache gern sport'], 'ich mache gern sport')
      ).toBe(true);
    });

    it('returns false when no pattern matches', () => {
      expect(
        matchPatterns(['ich lese gern', 'ich mache gern sport'], 'ich höre musik')
      ).toBe(false);
    });

    it('uses normalization', () => {
      expect(
        matchPatterns(['Ich lese gern.', 'Ich mache gern Sport.'], 'ich lese gern')
      ).toBe(true);
    });
  });
});