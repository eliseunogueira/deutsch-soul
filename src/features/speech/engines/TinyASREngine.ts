// src/features/speech/engines/TinyASREngine.ts
// TinyASR-web engine for offline speech recognition (currently disabled - not available in this environment)
//
// Note: This was intended to provide offline WASM-based speech recognition
// The tinyasr-web package requires proper WASM handling that isn't available
// in this build environment. Use NativeEngine (Web Speech API) or FirefoxOnDeviceEngine instead.

import type { SpeechRecognitionEngine, RecognitionConfig } from '../types';

export class TinyASREngine implements SpeechRecognitionEngine {
  name = 'tinyasr' as const;
  private _worker: Worker | null = null;

  onResult = (_transcript: string, _isFinal: boolean): void => {};
  onError = (_error: string): void => {};
  onEnd = (): void => {};

  async isAvailable(): Promise<boolean> {
    // Always report available but not actually usable
    // This allows selection but will fail on start
    return true;
  }

  async start(_config: RecognitionConfig): Promise<void> {
    throw new Error('TinyASR engine is currently not available in this environment. Please use Native Engine (Web Speech API) instead.');
  }

  stop(): void {
    if (this._worker) {
      this._worker.terminate();
      this._worker = null;
    }
  }
}