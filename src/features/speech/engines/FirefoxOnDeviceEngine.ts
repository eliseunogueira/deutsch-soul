// src/features/speech/engines/FirefoxOnDeviceEngine.ts
// Firefox 160+ on-device speech recognition engine

import type { SpeechRecognitionEngine, RecognitionConfig } from '../types';

interface SpeechRecognitionEvent extends Event {
  resultIndex: number;
  results: SpeechRecognitionResultList;
}

interface SpeechRecognitionResultList {
  [index: number]: SpeechRecognitionResult;
  length: number;
}

interface SpeechRecognitionResult {
  [index: number]: SpeechRecognitionAlternative;
  length: number;
  isFinal: boolean;
}

interface SpeechRecognitionAlternative {
  transcript: string;
  confidence: number;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
  message: string;
}

// Firefox 160+ adds static methods to SpeechRecognition
declare global {
  interface SpeechRecognitionConstructor {
    available(): Promise<boolean>;
    install(lang: string): Promise<void>;
  }
  interface Window {
    SpeechRecognition: SpeechRecognitionConstructor;
  }
}

interface SpeechRecognition extends EventTarget {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
  onstart: () => void;
}

export class FirefoxOnDeviceEngine implements SpeechRecognitionEngine {
  name = 'firefox-ondevice' as const;
  private recognition: SpeechRecognition | null = null;

  onResult = (_transcript: string, _isFinal: boolean): void => {};
  onError = (_error: string): void => {};
  onEnd = (): void => {};

  async isAvailable(): Promise<boolean> {
    if (typeof window === 'undefined') return false;

    // Check for SpeechRecognition with static available() method (Firefox 160+)
    const SpeechRecognitionCtor = window.SpeechRecognition;
    if (!SpeechRecognitionCtor) return false;
    if (typeof SpeechRecognitionCtor.available !== 'function') return false;

    try {
      return await SpeechRecognitionCtor.available();
    } catch {
      return false;
    }
  }

  async start(config: RecognitionConfig): Promise<void> {
    const SpeechRecognitionCtor = window.SpeechRecognition;
    if (!SpeechRecognitionCtor) {
      throw new Error('SpeechRecognition not available');
    }

    // Install German model if not already installed
    try {
      const isAvailable = await SpeechRecognitionCtor.available();
      if (!isAvailable) {
        await SpeechRecognitionCtor.install('de');
      }
    } catch {
      // If install fails or not supported, continue anyway
    }

    this.recognition = new SpeechRecognitionCtor();
    this.recognition.lang = config.lang;
    this.recognition.continuous = config.continuous;
    this.recognition.interimResults = config.interimResults;
    this.recognition.maxAlternatives = 1;

    this.recognition.onresult = (event: SpeechRecognitionEvent) => {
      const result = event.results[event.resultIndex];
      if (result && result.length > 0) {
        const transcript = result[0].transcript;
        this.onResult(transcript, result.isFinal);
      }
    };

    this.recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      this.onError(event.error);
    };

    this.recognition.onend = () => {
      this.onEnd();
    };

    this.recognition.start();
  }

  stop(): void {
    if (this.recognition) {
      try {
        this.recognition.stop();
      } catch {
        // Ignore errors on stop
      }
      this.recognition = null;
    }
  }
}