// src/features/speech/types.test.ts
// Type-check test to verify speech types compile correctly

import { describe, it, expect } from 'vitest';
import type { SpeechRecognitionEngine, RecognitionConfig, SpeechRecognitionResult } from './types';

describe('speech types', () => {
  it('accepts SpeechRecognitionEngine interface', () => {
    const engine: SpeechRecognitionEngine = {
      name: 'native',
      isAvailable: async () => true,
      start: async () => {},
      stop: () => {},
      onResult: () => {},
      onError: () => {},
      onEnd: () => {},
    };
    expect(engine.name).toBe('native');
  });

  it('accepts RecognitionConfig with all fields', () => {
    const config: RecognitionConfig = {
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
      modelPath: '/models/de.tinyasr.wasm',
      beamSize: 4,
    };
    expect(config.lang).toBe('de-DE');
  });

  it('accepts RecognitionConfig without optional fields', () => {
    const config: RecognitionConfig = {
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    };
    expect(config.lang).toBe('de-DE');
  });

  it('accepts SpeechRecognitionResult', () => {
    const result: SpeechRecognitionResult = {
      transcript: 'Ich komme aus Brasilien.',
      isFinal: true,
      confidence: 0.95,
    };
    expect(result.transcript).toBe('Ich komme aus Brasilien.');
  });
});
