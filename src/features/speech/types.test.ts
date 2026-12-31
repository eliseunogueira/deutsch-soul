// src/features/speech/types.test.ts
// Type-check only test to verify speech types compile correctly

import type { SpeechRecognitionEngine, RecognitionConfig, SpeechRecognitionResult } from './types';

// Test that SpeechRecognitionEngine interface is correctly shaped
const _engineCheck: SpeechRecognitionEngine = {
  name: 'native',
  isAvailable: async () => true,
  start: async () => {},
  stop: () => {},
  onResult: () => {},
  onError: () => {},
  onEnd: () => {},
};

// Test that RecognitionConfig accepts all required fields
const _configCheck: RecognitionConfig = {
  lang: 'de-DE',
  continuous: false,
  interimResults: true,
  modelPath: '/models/de.tinyasr.wasm',
  beamSize: 4,
};

// Test minimal config (optional fields omitted)
const _minimalConfig: RecognitionConfig = {
  lang: 'de-DE',
  continuous: false,
  interimResults: true,
};

// Test SpeechRecognitionResult shape
const _resultCheck: SpeechRecognitionResult = {
  transcript: 'Ich komme aus Brasilien.',
  isFinal: true,
  confidence: 0.95,
};

// Dummy to avoid empty export warning
const _typeCheck = true;