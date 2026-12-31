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
// This is a more complete type that includes both constructor and static methods
interface FirefoxSpeechRecognitionConstructor {
  new (): FirefoxSpeechRecognition;
  available(): Promise<boolean>;
  install(lang: string): Promise<void>;
}

interface FirefoxSpeechRecognition extends EventTarget {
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

// Extend window for Firefox-specific SpeechRecognition with static methods
// We use a declaration to augment the Window interface
declare global {
  interface Window {
    // Firefox 160+ SpeechRecognition with static available() and install() methods
    FirefoxOnDeviceSpeechRecognition: FirefoxSpeechRecognitionConstructor;
  }
}

export class FirefoxOnDeviceEngine implements SpeechRecognitionEngine {
  name = 'firefox-ondevice' as const;
  private recognition: FirefoxSpeechRecognition | null = null;

  onResult = (_transcript: string, _isFinal: boolean): void => {};
  onError = (_error: string): void => {};
  onEnd = (): void => {};

  async isAvailable(): Promise<boolean> {
    if (typeof window === 'undefined') return false;

    // Check for FirefoxOnDeviceSpeechRecognition with static available() method
    const ctor = (window as any).FirefoxOnDeviceSpeechRecognition;
    if (!ctor) return false;
    if (typeof ctor.available !== 'function') return false;

    try {
      return await ctor.available();
    } catch {
      return false;
    }
  }

  async start(config: RecognitionConfig): Promise<void> {
    const ctor = (window as any).FirefoxOnDeviceSpeechRecognition;
    if (!ctor) {
      throw new Error('FirefoxOnDeviceSpeechRecognition not available');
    }

    // Install German model if not already installed
    try {
      const isAvailable = await ctor.available();
      if (!isAvailable) {
        await ctor.install('de');
      }
    } catch {
      // If install fails or not supported, continue anyway
    }

    const recognition = new ctor();
    recognition.lang = config.lang;
    recognition.continuous = config.continuous;
    recognition.interimResults = config.interimResults;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const result = event.results[event.resultIndex];
      if (result && result.length > 0) {
        const transcript = result[0].transcript;
        this.onResult(transcript, result.isFinal);
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      this.onError(event.error);
    };

    recognition.onend = () => {
      this.onEnd();
    };

    recognition.start();
    this.recognition = recognition;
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