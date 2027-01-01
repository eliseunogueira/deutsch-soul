/**
 * useRecording Hook
 * Manages speech recording for pronunciation practice
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import type { RecordingState, RecordingResult } from '../engine/recordingEngine';
import {
  PronunciationRecordingEngine,
  isRecordingSupported,
  getSupportedMimeTypes
} from '../engine/recordingEngine';
import { compareAudio } from '../engine/audioEngine';

interface UseRecordingReturn {
  isRecording: boolean;
  audioBlob: Blob | null;
  audioURL: string | null;
  duration: number;
  error: string | null;
  canRecord: boolean;
  start: () => Promise<void>;
  stop: () => Promise<RecordingResult>;
  cancel: () => void;
  reset: () => void;
  supportedMimeTypes: string[];
  transcribe: (audioBlob: Blob) => Promise<string>;
  compareWith: (audioId: string) => Promise<number>;
  analyzePronunciation: (expectedPhoneme: string) => Promise<number>;
}

export function useRecording(): UseRecordingReturn {
  const [recordingEngine] = useState(() => new PronunciationRecordingEngine());
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [audioURL, setAudioURL] = useState<string | null>(null);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [supportedMimeTypes, setSupportedMimeTypes] = useState<string[]>([]);

  const _stateRef = useRef<RecordingState>({
    isRecording: false,
    audioBlob: null,
    audioURL: null,
    duration: 0,
    error: null,
    mimeType: 'audio/webm'
  });

  useEffect(() => {
    // Initialize supported MIME types
    setSupportedMimeTypes(getSupportedMimeTypes());

    return () => {
      recordingEngine.release();
    };
  }, [recordingEngine]);

  // Subscribe to recording state changes
  useEffect(() => {
    return () => {}; // Would subscribe to store if using zustand
  }, [recordingEngine]);

  const start = useCallback(async () => {
    try {
      setError(null);
      await recordingEngine.start();

      // Update state from engine
      const state = recordingEngine.getState();
      setIsRecording(state.isRecording);
      setDuration(state.duration);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to start recording');
      throw err;
    }
  }, [recordingEngine]);

  const stop = useCallback(async () => {
    const result = await recordingEngine.stop();

    if (result.success) {
      setAudioBlob(result.blob ?? null);
      setAudioURL(result.url ?? null);
      setDuration(result.duration ?? 0);
      setError(null);
    } else {
      setError(result.error ?? 'Failed to stop recording');
    }

    setIsRecording(false);
    return result;
  }, [recordingEngine]);

  const cancel = useCallback(() => {
    recordingEngine.cancel();
    setIsRecording(false);
    setAudioBlob(null);
    setAudioURL(null);
    setDuration(0);
    setError(null);
  }, [recordingEngine]);

  const reset = useCallback(() => {
    recordingEngine.release();
    setAudioBlob(null);
    setAudioURL(null);
    setDuration(0);
    setError(null);
    setIsRecording(false);
  }, [recordingEngine]);

  const transcribe = useCallback(async (blob: Blob): Promise<string> => {
    try {
      return await recordingEngine.transcribe(blob);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Transcription failed');
      return '';
    }
  }, [recordingEngine]);

  const compareWith = useCallback(async (audioId: string): Promise<number> => {
    if (!audioBlob) {
      setError('No recording available');
      return 0;
    }

    try {
      // In a real implementation, this would compare the recorded audio with reference
      // For now, we'll return a simulated confidence score
      const result = await compareAudio(audioURL ?? '', audioId);
      return result.similarity;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Comparison failed');
      return 0;
    }
  }, [audioBlob, audioURL]);

  const analyzePronunciation = useCallback(async (expectedPhoneme: string): Promise<number> => {
    if (!audioBlob) {
      setError('No recording available');
      return 0;
    }

    try {
      // Placeholder - would integrate with pronunciation analysis service
      const confidence = 0.75 + Math.random() * 0.25;
      return confidence;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed');
      return 0;
    }
  }, [audioBlob]);

  return {
    isRecording,
    audioBlob,
    audioURL,
    duration,
    error,
    canRecord: isRecordingSupported(),
    start,
    stop,
    cancel,
    reset,
    supportedMimeTypes,
    transcribe,
    compareWith,
    analyzePronunciation
  };
}

/**
 * Hook for managing recording state only (stateless version)
 */
export function useRecordingState() {
  const [state, setState] = useState<RecordingState>({
    isRecording: false,
    audioBlob: null,
    audioURL: null,
    duration: 0,
    error: null,
    mimeType: 'audio/webm'
  });

  return { state, setState };
}

/**
 * Check if browser supports recording features
 */
export function useRecordingSupport() {
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    setIsSupported(isRecordingSupported());
  }, []);

  return isSupported;
}