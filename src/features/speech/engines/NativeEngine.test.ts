// src/features/speech/engines/NativeEngine.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { NativeEngine } from './NativeEngine';

// Shared mock instance - use a single object that the class mutates
let mockInstance: {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: ReturnType<typeof vi.fn>;
  stop: ReturnType<typeof vi.fn>;
  abort: ReturnType<typeof vi.fn>;
  onresult: ((event: any) => void) | null;
  onerror: ((event: any) => void) | null;
  onend: (() => void) | null;
  onstart: (() => void) | null;
} = {
  lang: '',
  continuous: false,
  interimResults: false,
  maxAlternatives: 1,
  start: vi.fn(),
  stop: vi.fn(),
  abort: vi.fn(),
  onresult: null,
  onerror: null,
  onend: null,
  onstart: null,
};

class MockSpeechRecognition {
  // Use getters/setters to sync with shared mockInstance
  get lang() { return mockInstance.lang; }
  set lang(v: string) { mockInstance.lang = v; }

  get continuous() { return mockInstance.continuous; }
  set continuous(v: boolean) { mockInstance.continuous = v; }

  get interimResults() { return mockInstance.interimResults; }
  set interimResults(v: boolean) { mockInstance.interimResults = v; }

  get maxAlternatives() { return mockInstance.maxAlternatives; }
  set maxAlternatives(v: number) { mockInstance.maxAlternatives = v; }

  get start() { return mockInstance.start; }
  set start(v: ReturnType<typeof vi.fn>) { mockInstance.start = v; }

  get stop() { return mockInstance.stop; }
  set stop(v: ReturnType<typeof vi.fn>) { mockInstance.stop = v; }

  get abort() { return mockInstance.abort; }
  set abort(v: ReturnType<typeof vi.fn>) { mockInstance.abort = v; }

  get onresult() { return mockInstance.onresult; }
  set onresult(v: ((event: any) => void) | null) { mockInstance.onresult = v; }

  get onerror() { return mockInstance.onerror; }
  set onerror(v: ((event: any) => void) | null) { mockInstance.onerror = v; }

  get onend() { return mockInstance.onend; }
  set onend(v: (() => void) | null) { mockInstance.onend = v; }

  get onstart() { return mockInstance.onstart; }
  set onstart(v: (() => void) | null) { mockInstance.onstart = v; }

  constructor() {
    // Initialize the shared instance
    mockInstance.lang = '';
    mockInstance.continuous = false;
    mockInstance.interimResults = false;
    mockInstance.maxAlternatives = 1;
    mockInstance.start = vi.fn();
    mockInstance.stop = vi.fn();
    mockInstance.abort = vi.fn();
    mockInstance.onresult = null;
    mockInstance.onerror = null;
    mockInstance.onend = null;
    mockInstance.onstart = null;
  }
}

let OriginalSpeechRecognition: any;
let OriginalWebkitSpeechRecognition: any;

beforeEach(() => {
  OriginalSpeechRecognition = global.SpeechRecognition;
  OriginalWebkitSpeechRecognition = global.webkitSpeechRecognition;

  global.SpeechRecognition = MockSpeechRecognition;
  global.webkitSpeechRecognition = undefined;

  vi.clearAllMocks();
});

afterEach(() => {
  global.SpeechRecognition = OriginalSpeechRecognition;
  global.webkitSpeechRecognition = OriginalWebkitSpeechRecognition;
});

describe('NativeEngine', () => {
  it('isAvailable returns true when SpeechRecognition exists', async () => {
    const engine = new NativeEngine();
    const available = await engine.isAvailable();
    expect(available).toBe(true);
  });

  it('isAvailable returns true when webkitSpeechRecognition exists', async () => {
    global.SpeechRecognition = undefined;
    global.webkitSpeechRecognition = MockSpeechRecognition;

    const engine = new NativeEngine();
    const available = await engine.isAvailable();
    expect(available).toBe(true);
  });

  it('isAvailable returns false when neither exists', async () => {
    // @ts-expect-error - deliberately removing for test
    delete global.SpeechRecognition;
    // @ts-expect-error - deliberately removing for test
    delete global.webkitSpeechRecognition;
    // @ts-expect-error - also delete from window if it exists
    if (typeof window !== 'undefined') {
      // @ts-expect-error
      delete window.SpeechRecognition;
      // @ts-expect-error
      delete window.webkitSpeechRecognition;
    }

    const engine = new NativeEngine();
    const available = await engine.isAvailable();
    expect(available).toBe(false);
  });

  it('start configures recognition with provided config', async () => {
    const engine = new NativeEngine();

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    expect(mockInstance.lang).toBe('de-DE');
    expect(mockInstance.continuous).toBe(false);
    expect(mockInstance.interimResults).toBe(true);
    expect(mockInstance.maxAlternatives).toBe(1);
    expect(mockInstance.start).toHaveBeenCalled();
  });

  it('onResult is called with transcript and isFinal', async () => {
    const engine = new NativeEngine();
    const onResult = vi.fn();
    engine.onResult = onResult;

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    // Simulate recognition result
    const mockEvent = {
      resultIndex: 0,
      results: [
        {
          0: { transcript: 'Ich komme aus Brasilien', confidence: 0.95 },
          length: 1,
          isFinal: true,
        },
      ],
    };

    if (mockInstance.onresult) {
      mockInstance.onresult(mockEvent);
    }

    expect(onResult).toHaveBeenCalledWith('Ich komme aus Brasilien', true);
  });

  it('onError is called with error', async () => {
    const engine = new NativeEngine();
    const onError = vi.fn();
    engine.onError = onError;

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    const mockErrorEvent = { error: 'no-speech', message: 'No speech detected' };
    if (mockInstance.onerror) {
      mockInstance.onerror(mockErrorEvent);
    }

    expect(onError).toHaveBeenCalledWith('no-speech');
  });

  it('onEnd is called when recognition ends', async () => {
    const engine = new NativeEngine();
    const onEnd = vi.fn();
    engine.onEnd = onEnd;

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    if (mockInstance.onend) {
      mockInstance.onend();
    }

    expect(onEnd).toHaveBeenCalled();
  });

  it('stop calls recognition.stop()', async () => {
    const engine = new NativeEngine();

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    engine.stop();

    expect(mockInstance.stop).toHaveBeenCalled();
  });
});