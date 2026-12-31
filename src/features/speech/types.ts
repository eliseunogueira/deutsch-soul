// src/features/speech/types.ts
// Speech recognition engine adapter interface and configuration types

export interface SpeechRecognitionEngine {
  name: 'native' | 'tinyasr' | 'firefox-ondevice';
  isAvailable(): Promise<boolean>;
  start(config: RecognitionConfig): Promise<void>;
  stop(): void;
  onResult: (transcript: string, isFinal: boolean) => void;
  onError: (error: string) => void;
  onEnd: () => void;
}

export interface RecognitionConfig {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  modelPath?: string;
  beamSize?: 1 | 4;
}

export interface SpeechRecognitionResult {
  transcript: string;
  isFinal: boolean;
  confidence?: number;
}