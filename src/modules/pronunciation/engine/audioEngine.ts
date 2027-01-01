/**
 * Audio Engine
 * Web Audio API wrapper for playback and comparison
 */

export interface AudioPlayer {
  play: (audioId: string) => Promise<void>;
  stop: () => void;
  isPlaying: () => boolean;
  setVolume: (volume: number) => void;
  getDuration: (audioId: string) => Promise<number>;
  preload: (audioId: string) => Promise<void>;
}

export interface AudioComparisonOptions {
  threshold?: number; // 0-1 similarity threshold
  maxDelta?: number;  // Maximum allowed time delta in seconds
}

export interface AudioComparisonResult {
  similarity: number;
  matchedPhoneme: string;
  confidence: number;
  isCorrect: boolean;
}

export interface AudioManifestEntry {
  id: string;
  url?: string;
  description: string;
  phonemeId?: string;
  type: 'phoneme' | 'minimal-pair' | 'example-word';
}

export class PronunciationAudioEngine implements AudioPlayer {
  private currentAudio: HTMLAudioElement | null = null;
  private volume: number = 1.0;
  private audioCache: Map<string, HTMLAudioElement> = new Map();
  private audioManifest: Record<string, AudioManifestEntry>;

  constructor(audioManifest: Record<string, AudioManifestEntry>) {
    this.audioManifest = audioManifest;
  }

  async play(audioId: string): Promise<void> {
    try {
      const audio = await this.getOrCreateAudio(audioId);

      // Stop any currently playing audio
      if (this.currentAudio && this.currentAudio !== audio) {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      }

      this.currentAudio = audio;
      audio.volume = this.volume;
      await audio.play();
    } catch (error) {
      console.error(`Error playing audio ${audioId}:`, error);
      throw new Error(`Unable to play audio: ${audioId}`);
    }
  }

  stop(): void {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
  }

  isPlaying(): boolean {
    return this.currentAudio !== null && !this.currentAudio.paused;
  }

  setVolume(volume: number): void {
    this.volume = Math.max(0, Math.min(1, volume));
    if (this.currentAudio) {
      this.currentAudio.volume = this.volume;
    }
  }

  async getDuration(audioId: string): Promise<number> {
    const audio = await this.getOrCreateAudio(audioId);
    return audio.duration;
  }

  async preload(audioId: string): Promise<void> {
    await this.getOrCreateAudio(audioId);
  }

  private async getOrCreateAudio(audioId: string): Promise<HTMLAudioElement> {
    // Return cached audio if available
    if (this.audioCache.has(audioId)) {
      return this.audioCache.get(audioId)!;
    }

    // Get URL from manifest
    const manifestEntry = this.audioManifest[audioId];
    if (!manifestEntry) {
      throw new Error(`Audio ID not found in manifest: ${audioId}`);
    }

    const audio = new Audio();
    // Use URL if available, otherwise fall back to generating TTS
    audio.src = manifestEntry.url || '';
    audio.preload = 'auto';

    this.audioCache.set(audioId, audio);
    return audio;
  }
}

/**
 * Compare audio similarity using Web Audio API
 * Note: This is a simplified implementation. For production, use
 * dedicated speech recognition or professional audio comparison libraries.
 */
export async function compareAudio(
  audioId1: string,
  audioId2: string,
  options: AudioComparisonOptions = {}
): Promise<AudioComparisonResult> {
  const threshold = options.threshold ?? 0.85;

  // For a real implementation, this would:
  // 1. Load both audio files
  // 2. Extract features (MFCC, spectral features, etc.)
  // 3. Calculate similarity using DTW or similar algorithms

  // Placeholder implementation - in production, use actual audio analysis
  const similarity = Math.random() * 0.5 + 0.5; // Mock similarity 0.5-1.0
  const confidence = similarity;

  return {
    similarity,
    matchedPhoneme: audioId1,
    confidence,
    isCorrect: similarity >= threshold
  };
}

/**
 * Generate speech synthesis audio using Web Speech API
 */
export function synthesizeSpeech(
  text: string,
  lang: string = 'de-DE',
  pitch: number = 1.0,
  rate: number = 1.0,
  volume: number = 1.0
): Promise<void> {
  return new Promise((resolve, reject) => {
    if (!('speechSynthesis' in window)) {
      reject(new Error('Speech synthesis not supported'));
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.pitch = pitch;
    utterance.rate = rate;
    utterance.volume = volume;

    utterance.onend = () => resolve();
    utterance.onerror = (e) => reject(e);

    window.speechSynthesis.speak(utterance);
  });
}

/**
 * Get available speech synthesis voices
 */
export async function getAvailableVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      resolve([]);
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
    } else {
      // Voices may not be loaded yet
      window.speechSynthesis.onvoiceschanged = () => {
        resolve(window.speechSynthesis.getVoices());
      };
    }
  });
}

/**
 * Find German voice from available voices
 */
export function findGermanVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  return voices.find(v =>
    v.lang.startsWith('de') && v.name.toLowerCase().includes('german')
  ) || voices.find(v => v.lang === 'de-DE') || null;
}

/**
 * Preload audio files for better UX
 */
export async function preloadAudioFiles(
  audioIds: string[],
  audioManifest: Record<string, AudioManifestEntry>
): Promise<void> {
  const promises = audioIds.map(id => {
    const manifestEntry = audioManifest[id];
    const url = manifestEntry?.url;
    if (!url) return Promise.resolve();

    return new Promise<void>((resolve, reject) => {
      const audio = new Image();
      audio.src = url;
      audio.onload = () => resolve();
      audio.onerror = () => reject(new Error(`Failed to preload ${id}`));
    });
  });

  await Promise.all(promises);
}

/**
 * Calculate confidence score for pronunciation
 * Note: Requires actual speech recognition API
 */
export function calculatePronunciationConfidence(
  transcript: string,
  expected: string,
  phoneme: string
): number {
  if (!transcript || !expected) return 0;

  // Simplified Levenshtein distance approach
  const distance = levenshteinDistance(transcript.toLowerCase(), expected.toLowerCase());
  const maxLength = Math.max(transcript.length, expected.length);

  if (maxLength === 0) return 1;

  const similarity = 1 - (distance / maxLength);

  // Weight by phoneme difficulty (critical phonemes need higher accuracy)
  const difficultyWeights: Record<string, number> = {
    'critical': 1.2,
    'high': 1.0,
    'medium': 0.8,
    'easy': 0.6
  };

  const weight = difficultyWeights[getDifficultyForPhoneme(phoneme)] ?? 1;

  return Math.min(1, similarity * weight);
}

function levenshteinDistance(a: string, b: string): number {
  const matrix: number[][] = Array(a.length + 1).fill(null).map(() => Array(b.length + 1).fill(0));

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = 1 + Math.min(matrix[i - 1][j], matrix[i][j - 1], matrix[i - 1][j - 1]);
      }
    }
  }

  return matrix[a.length][b.length];
}

function getDifficultyForPhoneme(phonemeId: string): 'critical' | 'high' | 'medium' | 'easy' {
  // This would be imported from phonemes data
  const criticalPhonemes = ['phoneme_y_short', 'phoneme_y_long', 'phoneme_oe_short', 'phoneme_oe_long', 'consonant_sch', 'consonant_ch_ach', 'consonant_pf'];
  const highPhonemes = ['consonant_s', 'consonant_sh', 'consonant_f', 'consonant_v'];
  const mediumPhonemes = ['consonant_p', 'consonant_t', 'consonant_k'];

  if (criticalPhonemes.includes(phonemeId)) return 'critical';
  if (highPhonemes.includes(phonemeId)) return 'high';
  if (mediumPhonemes.includes(phonemeId)) return 'medium';
  return 'easy';
}