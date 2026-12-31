// src/utils/audioPlayer.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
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

  // Create a proper Audio constructor mock that captures event handlers
  const createMockAudioClass = () => {
    return class MockAudio {
      public play = vi.fn().mockResolvedValue(undefined);
      public pause = vi.fn();
      public addEventListener = vi.fn((event: string, handler: () => void) => {
        if (!audioEventHandlers.has(event)) {
          audioEventHandlers.set(event, []);
        }
        audioEventHandlers.get(event)!.push(handler);
      });
      public removeEventListener = vi.fn((event: string, handler: () => void) => {
        const handlers = audioEventHandlers.get(event);
        if (handlers) {
          const idx = handlers.indexOf(handler);
          if (idx >= 0) handlers.splice(idx, 1);
        }
      });
      public src = '';

      constructor(public url: string) {
        this.src = url;
        audioEventHandlers.clear(); // Reset for each new audio instance
      }
    };
  };

  // Mock SpeechSynthesisUtterance
  const createMockUtteranceClass = () => {
    return class MockSpeechSynthesisUtterance {
      public text: string;
      public lang = '';
      public rate = 1;
      public voice: SpeechSynthesisVoice | null = null;
      public onend: (() => void) | null = null;
      public onerror: ((event: SpeechSynthesisErrorEvent) => void) | null = null;

      constructor(text: string) {
        this.text = text;
        utteranceEventHandlers.onend = null;
        utteranceEventHandlers.onerror = null;

        // Proxy the setters to capture handlers
        Object.defineProperty(this, 'onend', {
          set: (handler: (() => void) | null) => { utteranceEventHandlers.onend = handler; },
          get: () => utteranceEventHandlers.onend,
        });
        Object.defineProperty(this, 'onerror', {
          set: (handler: ((event: SpeechSynthesisErrorEvent) => void) | null) => { utteranceEventHandlers.onerror = handler; },
          get: () => utteranceEventHandlers.onerror,
        });
      }
    };
  };

  let MockAudioClass: ReturnType<typeof createMockAudioClass>;
  let MockUtteranceClass: ReturnType<typeof createMockUtteranceClass>;

  beforeEach(() => {
    vi.clearAllMocks();
    audioEventHandlers.clear();
    utteranceEventHandlers = { onend: null, onerror: null };

    MockAudioClass = createMockAudioClass();
    MockUtteranceClass = createMockUtteranceClass();

    // Mock speechSynthesis
    global.speechSynthesis = {
      speak: vi.fn(),
      cancel: vi.fn(),
      getVoices: vi.fn(() => []),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as any;

    // Mock SpeechSynthesisUtterance
    global.SpeechSynthesisUtterance = MockUtteranceClass as any;

    // Mock Audio constructor
    global.Audio = MockAudioClass as any;
  });

  afterEach(() => {
    audioPlayer.stop();
    vi.restoreAllMocks();
  });

  // Helper to trigger audio event
  const triggerAudioEvent = (event: string) => {
    const handlers = audioEventHandlers.get(event);
    if (handlers) {
      handlers.forEach(h => queueMicrotask(h));
    }
  };

  it('playFile resolves on ended', async () => {
    const playPromise = audioPlayer.play({
      ...mockItem,
      audio: { fileUrl: '/test.mp3', tts: { enabled: false, lang: 'de-DE', rate: 0.85 } }
    });

    // Trigger the 'ended' event
    triggerAudioEvent('ended');

    // Wait for microtasks to process
    await Promise.resolve();

    await expect(playPromise).resolves.toBeUndefined();
  });

  it('playFile rejects on error', async () => {
    const playPromise = audioPlayer.play({
      ...mockItem,
      audio: { fileUrl: '/test.mp3', tts: { enabled: false, lang: 'de-DE', rate: 0.85 } }
    });

    // Trigger the 'error' event
    triggerAudioEvent('error');

    await Promise.resolve();

    await expect(playPromise).rejects.toThrow('Falha ao reproduzir áudio');
  });

  it('playTTS uses selected voice', async () => {
    const mockVoices = [
      { name: 'Google Deutsch', lang: 'de-DE', localService: false },
      { name: 'Microsoft Hedda', lang: 'de-DE', localService: true },
    ];
    global.speechSynthesis.getVoices = vi.fn(() => mockVoices);

    const playPromise = audioPlayer.play(mockItem);

    // Trigger the onend callback
    await Promise.resolve();
    if (utteranceEventHandlers.onend) {
      utteranceEventHandlers.onend();
    }

    await expect(playPromise).resolves.toBeUndefined();

    expect(global.speechSynthesis.speak).toHaveBeenCalled();
    const utterance = (global.speechSynthesis.speak as any).mock.calls[0][0];
    expect(utterance.lang).toBe('de-DE');
    expect(utterance.rate).toBe(0.85);
  });

  it('stop cancels current audio and TTS', () => {
    audioPlayer.play({ ...mockItem, audio: { fileUrl: '/test.mp3', tts: { enabled: false, lang: 'de-DE', rate: 0.85 } } });
    audioPlayer.stop();

    expect(global.speechSynthesis.cancel).toHaveBeenCalled();
  });
});