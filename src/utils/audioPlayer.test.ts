// src/utils/audioPlayer.test.ts
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { audioPlayer } from './audioPlayer';
import type { LearningItem } from '../types/lesson';

describe('audioPlayer', () => {
  const mockItem: LearningItem = {
    id: 'L01-01',
    category: 'greeting',
    skill: 'vocabulary',
    register: 'formal',
    german: 'Guten Tag!',
    portuguese: 'Bom dia!',
    pronunciationApproximation: 'Gú-ten Taak',
    ipa: '/ˈɡuːtn̩ taːk/',
    audio: { tts: { enabled: true, lang: 'de-DE', rate: 0.85 } },
    context: 'Test',
    vocabularyNotes: '',
  };

  // Store event handlers for manual triggering
  let audioEventHandlers: Map<string, (() => void)[]> = new Map();
  let utteranceEventHandlers: { onend: (() => void) | null; onerror: ((event: SpeechSynthesisErrorEvent) => void) | null } = { onend: null, onerror: null };

  beforeEach(() => {
    vi.clearAllMocks();
    audioEventHandlers.clear();
    utteranceEventHandlers = { onend: null, onerror: null };

    // Mock Audio class - must be before each test
    class MockAudio {
      play = vi.fn().mockResolvedValue(undefined);
      pause = vi.fn();
      src = '';
      addEventListener = vi.fn((event: string, handler: () => void) => {
        if (!audioEventHandlers.has(event)) {
          audioEventHandlers.set(event, []);
        }
        audioEventHandlers.get(event)!.push(handler);
      });
      removeEventListener = vi.fn();
      constructor(url: string) {
        this.src = url;
      }
    }

    // Mock SpeechSynthesisUtterance class
    class MockSpeechSynthesisUtterance {
      text: string;
      lang = '';
      rate = 1;
      voice: SpeechSynthesisVoice | null = null;
      onend: (() => void) | null = null;
      onerror: ((event: SpeechSynthesisErrorEvent) => void) | null = null;

      constructor(text: string) {
        this.text = text;
        Object.defineProperty(this, 'onend', {
          set: (handler: (() => void) | null) => { utteranceEventHandlers.onend = handler; },
          get: () => utteranceEventHandlers.onend,
        });
        Object.defineProperty(this, 'onerror', {
          set: (handler: ((event: SpeechSynthesisErrorEvent) => void) | null) => { utteranceEventHandlers.onerror = handler; },
          get: () => utteranceEventHandlers.onerror,
        });
      }
    }

    (globalThis as any).Audio = MockAudio;
    (globalThis as any).speechSynthesis = {
      speak: vi.fn(),
      cancel: vi.fn(),
      getVoices: vi.fn(() => []),
    };
    (globalThis as any).SpeechSynthesisUtterance = MockSpeechSynthesisUtterance;
  });

  afterEach(() => {
    audioPlayer.stop();
  });

  it('playFile resolves on ended', async () => {
    const playPromise = audioPlayer.play({
      ...mockItem,
      audio: { fileUrl: '/test.mp3', tts: { enabled: false, lang: 'de-DE', rate: 0.85 } }
    });

    // Trigger the 'ended' event
    const handlers = audioEventHandlers.get('ended');
    if (handlers) {
      handlers.forEach(h => queueMicrotask(h));
    }

    await Promise.resolve();

    await expect(playPromise).resolves.toBeUndefined();
  });

  it('playFile rejects on error', async () => {
    const playPromise = audioPlayer.play({
      ...mockItem,
      audio: { fileUrl: '/test.mp3', tts: { enabled: false, lang: 'de-DE', rate: 0.85 } }
    });

    // Trigger the 'error' event
    const handlers = audioEventHandlers.get('error');
    if (handlers) {
      handlers.forEach(h => queueMicrotask(h));
    }

    await Promise.resolve();

    await expect(playPromise).rejects.toThrow('Falha ao reproduzir áudio');
  });

  it('playTTS uses selected voice', async () => {
    (globalThis as any).speechSynthesis = {
      speak: vi.fn(),
      cancel: vi.fn(),
      getVoices: vi.fn(() => [
        { name: 'Google Deutsch', lang: 'de-DE', localService: false },
      ]),
    };

    const playPromise = audioPlayer.play(mockItem);

    await Promise.resolve();
    if (utteranceEventHandlers.onend) {
      utteranceEventHandlers.onend();
    }

    await expect(playPromise).resolves.toBeUndefined();

    expect((globalThis as any).speechSynthesis.speak).toHaveBeenCalled();
    const utterance = (globalThis as any).speechSynthesis.speak.mock.calls[0][0];
    expect(utterance.lang).toBe('de-DE');
    expect(utterance.rate).toBe(0.85);
  });

  it('stop cancels current audio and TTS', () => {
    audioPlayer.play({ ...mockItem, audio: { fileUrl: '/test.mp3', tts: { enabled: false, lang: 'de-DE', rate: 0.85 } } });
    audioPlayer.stop();

    expect((globalThis as any).speechSynthesis.cancel).toHaveBeenCalled();
  });
});
