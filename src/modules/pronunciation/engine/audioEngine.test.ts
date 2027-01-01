import { PronunciationAudioEngine, compareAudio, synthesizeSpeech, calculatePronunciationConfidence } from './audioEngine';
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';

describe('audio engine', () => {
  describe('PronunciationAudioEngine', () => {
    const audioManifest: Record<string, { id: string; description: string; type: 'phoneme' }> = {
      'phoneme_a_short': { id: 'phoneme_a_short', description: 'Test', type: 'phoneme' },
      'phoneme_a_long': { id: 'phoneme_a_long', description: 'Test', type: 'phoneme' }
    };

    let engine: PronunciationAudioEngine;

    beforeEach(() => {
      engine = new PronunciationAudioEngine(audioManifest);
    });

    afterEach(() => {
      engine.stop();
    });

    describe('play', () => {
      it('throws error for unknown audio ID', async () => {
        await expect(engine.play('unknown')).rejects.toThrow();
      });
    });

    describe('stop', () => {
      it('can be called without error', () => {
        expect(() => engine.stop()).not.toThrow();
      });
    });

    describe('isPlaying', () => {
      it('returns false when no audio is playing', () => {
        expect(engine.isPlaying()).toBe(false);
      });
    });

    describe('setVolume', () => {
      it('clamps volume between 0 and 1', () => {
        engine.setVolume(-0.5);
        expect(engine['volume']).toBe(0);
        engine.setVolume(2);
        expect(engine['volume']).toBe(1);
      });
    });
  });

  describe('compareAudio', () => {
    it('returns comparison result', async () => {
      const result = await compareAudio('audio1', 'audio2');
      expect(result).toHaveProperty('similarity');
      expect(result).toHaveProperty('matchedPhoneme');
      expect(result).toHaveProperty('confidence');
      expect(result).toHaveProperty('isCorrect');
    });

    it('accepts custom threshold', async () => {
      const result = await compareAudio('a', 'b', { threshold: 0.9 });
      expect(result.similarity).toBeGreaterThanOrEqual(0);
      expect(result.similarity).toBeLessThanOrEqual(1);
    });
  });

  describe('synthesizeSpeech', () => {
    it('rejects when speechSynthesis not available', async () => {
      const original = (window as any).speechSynthesis;
      delete (window as any).speechSynthesis;

      await expect(synthesizeSpeech('Hallo')).rejects.toThrow();

      (window as any).speechSynthesis = original;
    });
  });

  describe('calculatePronunciationConfidence', () => {
    it('returns 0 for empty inputs', () => {
      expect(calculatePronunciationConfidence('', 'Hallo', 'phoneme_a')).toBe(0);
      expect(calculatePronunciationConfidence('Hallo', '', 'phoneme_a')).toBe(0);
    });

    it('returns reasonable confidence for identical strings', () => {
      const confidence = calculatePronunciationConfidence('hallo', 'hallo', 'phoneme_a');
      expect(confidence).toBeGreaterThan(0);
      expect(confidence).toBeLessThanOrEqual(1);
    });

    it('calculates lower confidence for different strings', () => {
      const confidence = calculatePronunciationConfidence('halla', 'hallo', 'phoneme_a');
      expect(confidence).toBeLessThan(1);
      expect(confidence).toBeGreaterThan(0);
    });
  });
});