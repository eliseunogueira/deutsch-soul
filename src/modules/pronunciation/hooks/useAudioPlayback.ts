/**
 * useAudioPlayback Hook
 * Manages audio playback state and controls
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { PronunciationAudioEngine, synthesizeSpeech, getAvailableVoices, findGermanVoice } from '../engine/audioEngine';
import { AUDIO_MANIFEST } from '../data/audioManifest';

interface UseAudioPlaybackReturn {
  isPlaying: boolean;
  currentAudioId: string | null;
  play: (audioId: string) => Promise<void>;
  stop: () => void;
  pause: () => void;
  resume: () => void;
  setVolume: (volume: number) => void;
  volume: number;
  speak: (text: string, lang?: string) => Promise<void>;
  currentVoice: SpeechSynthesisVoice | null;
  availableVoices: SpeechSynthesisVoice[];
  setVoice: (voice: SpeechSynthesisVoice) => void;
  duration: number;
  currentTime: number;
  voiceName: string | undefined;
  setVoiceName: (name: string | undefined) => void;
}

const audioEngine = new PronunciationAudioEngine(AUDIO_MANIFEST);

// Local storage key for persisting voice selection
const VOICE_STORAGE_KEY = 'deutsch-soul-selected-voice';

export function useAudioPlayback(): UseAudioPlaybackReturn {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentAudioId, setCurrentAudioId] = useState<string | null>(null);
  const [volume, setVolumeState] = useState(1);
  const [currentVoice, setCurrentVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [voiceName, setVoiceName] = useState<string | undefined>(() => {
    // Initialize from localStorage on first render
    if (typeof window !== 'undefined') {
      return localStorage.getItem(VOICE_STORAGE_KEY) || undefined;
    }
    return undefined;
  });
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);

  const playbackRef = useRef<HTMLAudioElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isSpeakingRef = useRef(false);

  // Persist voiceName to localStorage
  useEffect(() => {
    if (voiceName !== undefined) {
      localStorage.setItem(VOICE_STORAGE_KEY, voiceName);
    }
  }, [voiceName]);

  useEffect(() => {
    // Initialize voices on mount
    initVoices();
  }, []); // Simplified - speechSynthesis events are handled in audioEngine

  const initVoices = async () => {
    if ('speechSynthesis' in window) {
      const voices = await getAvailableVoices();
      setAvailableVoices(voices);
      const germanVoice = findGermanVoice(voices);
      if (germanVoice) {
        setCurrentVoice(germanVoice);
        // If no voiceName was set, auto-select German voice
        if (!voiceName) {
          setVoiceName(germanVoice.name);
        }
      }
    }
  };

  const play = useCallback(async (audioId: string) => {
    // Stop any current playback and cancel speech
    audioEngine.stop();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    try {
      await audioEngine.play(audioId);
      setCurrentAudioId(audioId);

      // For TTS, isPlaying will be updated by speechSynthesis events
      // Start a timer to check if still playing
      const checkInterval = setInterval(() => {
        setIsPlaying(window.speechSynthesis.speaking);
      }, 100);
      timerRef.current = checkInterval;

      // Update duration
      const loadedDuration = await audioEngine.getDuration(audioId).catch(() => 0);
      setDuration(loadedDuration);
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  }, []);

  const stop = useCallback(() => {
    audioEngine.stop();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setCurrentAudioId(null);
    setCurrentTime(0);

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const pause = useCallback(() => {
    if (isPlaying && playbackRef.current) {
      playbackRef.current.pause();
      setIsPlaying(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  }, [isPlaying]);

  const resume = useCallback(() => {
    if (currentAudioId && playbackRef.current) {
      playbackRef.current.play();
      setIsPlaying(true);
      timerRef.current = setInterval(() => {
        setCurrentTime(prev => prev + 0.1);
      }, 100);
    }
  }, [currentAudioId]);

  const setVolume = useCallback((newVolume: number) => {
    const clamped = Math.max(0, Math.min(1, newVolume));
    setVolumeState(clamped);
    audioEngine.setVolume(clamped);
  }, []);

  const speak = useCallback(async (text: string, lang: string = 'de-DE') => {
    try {
      const voice = currentVoice || undefined;
      await synthesizeSpeech(text, lang, 1.0, 1.0, volume);
    } catch (error) {
      console.error('Error speaking:', error);
    }
  }, [currentVoice, volume]);

  const setVoice = useCallback((voice: SpeechSynthesisVoice) => {
    setCurrentVoice(voice);
    setVoiceName(voice.name);
    // Apply voice to the audio engine
    (audioEngine as any).setVoice(voice);
  }, []);

  return {
    isPlaying,
    currentAudioId,
    play,
    stop,
    pause,
    resume,
    setVolume,
    volume,
    speak,
    currentVoice,
    availableVoices,
    setVoice,
    duration,
    currentTime,
    voiceName,
    setVoiceName
  };
}

/**
 * Hook for managing speech synthesis voices
 */
export function useSpeechVoices() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);

  useEffect(() => {
    if ('speechSynthesis' in window) {
      const loadVoices = () => {
        const availableVoices = window.speechSynthesis.getVoices();
        setVoices(availableVoices);

        // Auto-select German voice if available
        const germanVoice = availableVoices.find(v =>
          v.lang.startsWith('de') && v.name.toLowerCase().includes('german')
        ) || availableVoices.find(v => v.lang === 'de-DE');

        if (germanVoice) {
          setSelectedVoice(germanVoice);
        }
      };

      loadVoices();

      if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
        window.speechSynthesis.onvoiceschanged = loadVoices;
      }
    }
  }, []);

  return { voices, selectedVoice, setSelectedVoice };
}