// src/features/speech/SpeechRecognizer.ts
// Unified speech recognition interface with engine auto-selection

import type { SpeechRecognitionEngine, RecognitionConfig } from './types';
import { NativeEngine } from './engines/NativeEngine';
import { FirefoxOnDeviceEngine } from './engines/FirefoxOnDeviceEngine';
import { TinyASREngine } from './engines/TinyASREngine';

export class SpeechRecognizer {
  private engine: SpeechRecognitionEngine | null = null;
  private enginePromise: Promise<SpeechRecognitionEngine> | null = null;

  /**
   * Get the best available speech recognition engine.
   * Priority: Firefox on-device > Native Web Speech API > TinyASR (if user opts in)
   */
  async getEngine(preferOffline = false): Promise<SpeechRecognitionEngine> {
    if (this.engine) return this.engine;
    if (this.enginePromise) return this.enginePromise;

    this.enginePromise = this.selectEngine(preferOffline);
    this.engine = await this.enginePromise;
    return this.engine;
  }

  private async selectEngine(preferOffline: boolean): Promise<SpeechRecognitionEngine> {
    // 1. Firefox 160+ on-device (best privacy + offline)
    const firefoxEngine = new FirefoxOnDeviceEngine();
    if (await firefoxEngine.isAvailable()) {
      return firefoxEngine;
    }

    // 2. Native Web Speech API (widest support)
    const nativeEngine = new NativeEngine();
    if (await nativeEngine.isAvailable()) {
      return nativeEngine;
    }

    // 3. TinyASR (optional offline mode, user must opt in)
    if (preferOffline) {
      const tinyasrEngine = new TinyASREngine();
      if (await tinyasrEngine.isAvailable()) {
        return tinyasrEngine;
      }
    }

    throw new Error('No speech recognition engine available in this browser');
  }

  /**
   * Perform a single recognition session.
   * Returns the final transcript when recognition ends.
   */
  async recognizeOnce(config: RecognitionConfig, preferOffline = false): Promise<string> {
    const engine = await this.getEngine(preferOffline);

    return new Promise((resolve, reject) => {
      let finalTranscript = '';

      engine.onResult = (transcript: string, isFinal: boolean) => {
        if (isFinal) {
          finalTranscript = transcript;
        }
      };

      engine.onError = (error: string) => {
        // Don't reject on 'no-speech' or 'aborted' - treat as empty result
        if (error === 'no-speech' || error === 'aborted') {
          resolve('');
        } else {
          reject(new Error(`Speech recognition error: ${error}`));
        }
      };

      engine.onEnd = () => {
        resolve(finalTranscript);
      };

      engine.start(config).catch(reject);
    });
  }

  stop(): void {
    this.engine?.stop();
  }

  reset(): void {
    this.engine = null;
    this.enginePromise = null;
  }
}

// Singleton instance for app-wide use
export const speechRecognizer = new SpeechRecognizer();