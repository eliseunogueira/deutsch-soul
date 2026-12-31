// src/features/speech/engines/TinyASREngine.ts
// TinyASR-web engine for offline speech recognition (optional)

import type { SpeechRecognitionEngine, RecognitionConfig } from '../types';

export class TinyASREngine implements SpeechRecognitionEngine {
  name = 'tinyasr' as const;
  private worker: Worker | null = null;
  private modelLoaded = false;

  onResult = (_transcript: string, _isFinal: boolean): void => {};
  onError = (_error: string): void => {};
  onEnd = (): void => {};

  async isAvailable(): Promise<boolean> {
    if (typeof window === 'undefined') return false;
    if (typeof Worker === 'undefined') return false;
    if (typeof WebAssembly === 'undefined') return false;
    return true;
  }

  async start(config: RecognitionConfig): Promise<void> {
    if (this.worker) {
      this.worker.terminate();
    }

    // Dynamic import of TinyASR to avoid bundling WASM unless needed
    // This is an optional dependency - if not installed, throw a helpful error
    try {
      await import('tinyasr-web');

      // Create worker for background processing
      this.worker = new Worker(
        new URL('./tinyasr-worker.ts', import.meta.url),
        { type: 'module' }
      );

      this.worker.onmessage = (event) => {
        const { type, text, isFinal, error } = event.data;

        switch (type) {
          case 'result':
            this.onResult(text, isFinal);
            break;
          case 'error':
            this.onError(error);
            break;
          case 'end':
            this.onEnd();
            break;
          case 'ready':
            this.modelLoaded = true;
            break;
        }
      };

      this.worker.onerror = (error) => {
        this.onError(`Worker error: ${error.message}`);
      };

      // Initialize with model
      const modelPath = config.modelPath || '/models/de.tinyasr.wasm';
      const beamSize = config.beamSize || 4;

      this.worker.postMessage({
        type: 'init',
        modelPath,
        beamSize,
        lang: config.lang,
      });

      // Wait for model to load
      await this.waitForModelLoad();

      // Start recognition
      this.worker.postMessage({ type: 'start' });
    } catch (error) {
      if (error instanceof Error && error.message.includes('tinyasr-web')) {
        this.onError('TinyASR not installed. Run: npm install tinyasr-web');
      } else {
        this.onError(`Failed to initialize TinyASR: ${error}`);
      }
      throw error;
    }
  }

  private waitForModelLoad(): Promise<void> {
    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('TinyASR model load timeout'));
      }, 30000);

      const checkLoaded = () => {
        if (this.modelLoaded) {
          clearTimeout(timeout);
          resolve();
        } else {
          setTimeout(checkLoaded, 100);
        }
      };
      checkLoaded();
    });
  }

  stop(): void {
    if (this.worker) {
      this.worker.postMessage({ type: 'stop' });
      this.worker.terminate();
      this.worker = null;
      this.modelLoaded = false;
    }
  }
}