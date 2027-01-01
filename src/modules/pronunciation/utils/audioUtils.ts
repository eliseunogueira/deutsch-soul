/**
 * Audio Utilities
 * Helper functions for audio manipulation and processing
 */

import type { Phoneme } from '../types/phoneme';
import { PHONEMES } from '../data/phonemes';

export interface AudioAnalysis {
  frequency: number;
  amplitude: number;
  duration: number;
  phoneme: string;
}

export interface PhonemeMatch {
  phoneme: Phoneme;
  similarity: number;
  confidence: number;
}

/**
 * Format duration in seconds to MM:SS format
 */
export function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Format time in milliseconds to HH:MM:SS.mmm format
 */
export function formatTime(ms: number): string {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const millis = ms % 1000;

  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${millis.toString().padStart(3, '0')}`;
}

/**
 * Calculate RMS (Root Mean Square) from audio data
 */
export function calculateRMS(data: Float32Array): number {
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    sum += data[i] * data[i];
  }
  return Math.sqrt(sum / data.length);
}

/**
 * Find peaks in audio data
 */
export function findPeaks(data: Float32Array, threshold: number = 0.1): number[] {
  const peaks: number[] = [];

  for (let i = 1; i < data.length - 1; i++) {
    if (data[i] > data[i - 1] && data[i] > data[i + 1] && data[i] > threshold) {
      peaks.push(i);
    }
  }

  return peaks;
}

/**
 * Convert audio blob to buffer
 */
export async function blobToBuffer(blob: Blob): Promise<AudioBuffer> {
  const arrayBuffer = await blob.arrayBuffer();
  const audioContext = new AudioContext();
  return await audioContext.decodeAudioData(arrayBuffer);
}

/**
 * Get audio sample rate
 */
export function getSampleRate(blob: Blob): Promise<number> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const audio = new Audio();

    audio.addEventListener('loadedmetadata', () => {
      URL.revokeObjectURL(url);
      resolve(audio.duration);
    });

    audio.addEventListener('error', () => {
      URL.revokeObjectURL(url);
      reject(new Error('Failed to read audio metadata'));
    });

    audio.src = url;
  });
}

/**
 * Check if audio is silent (below threshold)
 */
export function isSilent(data: Float32Array, threshold: number = 0.01): boolean {
  const rms = calculateRMS(data);
  return rms < threshold;
}

/**
 * Normalize audio data to range [-1, 1]
 */
export function normalizeAudioData(data: Float32Array): Float32Array {
  let max = 0;
  for (let i = 0; i < data.length; i++) {
    if (Math.abs(data[i]) > max) {
      max = Math.abs(data[i]);
    }
  }

  if (max === 0) return data;

  return data.map(sample => sample / max);
}

/**
 * Get phoneme from audio features
 */
export function identifyPhoneme(
  frequency: number,
  amplitude: number,
  duration: number
): Phoneme | null {
  // Simplified heuristic - in production, use ML-based detection
  const candidates = PHONEMES.filter(p => {
    // Basic frequency-based matching (placeholder)
    return duration > 0.1; // At least 100ms
  });

  if (candidates.length === 0) return null;

  // Return most likely candidate based on some criteria
  return candidates[0];
}

/**
 * Calculate phoneme similarity from audio features
 */
export function calculatePhonemeSimilarity(
  features: AudioAnalysis,
  phoneme: Phoneme
): number {
  // Simplified similarity calculation
  // In production, compare MFCCs or other acoustic features
  return 0.5;
}

/**
 * Create audio context with proper constraints
 */
export function createAudioContext(): AudioContext {
  const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
  return new AudioContext();
}

/**
 * Wait for audio to finish playing
 */
export function waitForAudio(audio: HTMLAudioElement): Promise<void> {
  return new Promise((resolve) => {
    if (!audio.src) {
      resolve();
      return;
    }

    if (!audio.paused) {
      audio.addEventListener('ended', () => resolve(), { once: true });
    } else {
      resolve();
    }
  });
}

/**
 * Preload audio files
 */
export async function preloadAudio(urls: string[]): Promise<void[]> {
  return Promise.all(
    urls.map(url => {
      return new Promise<void>((resolve, reject) => {
        const audio = new Audio();
        audio.preload = 'auto';

        audio.addEventListener('canplaythrough', () => resolve());
        audio.addEventListener('error', () => reject(new Error(`Failed to preload ${url}`)));

        audio.src = url;
      });
    })
  );
}