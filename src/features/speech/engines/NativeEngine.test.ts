// src/features/speech/engines/NativeEngine.test.ts
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { NativeEngine } from './NativeEngine';

// Shared mock instance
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
} | null = null;

// Create a proper mock class with getters/setters
class MockSpeechRecognition {
  get lang() { return mockInstance ? mockInstance.lang : ''; }
  set lang(v: string) { if (mockInstance) mockInstance.lang = v; }

  get continuous() { return mockInstance ? mockInstance.continuous : false; }
  set continuous(v: boolean) { if (mockInstance) mockInstance.continuous = v; }

  get interimResults() { return mockInstance ? mockInstance.interimResults : false; }
  set interimResults(v: boolean) { if (mockInstance) mockInstance.interimResults = v; }

  get maxAlternatives() { return mockInstance ? mockInstance.maxAlternatives : 1; }
  set maxAlternatives(v: number) { if (mockInstance) mockInstance.maxAlternatives = v; }

  get start() { return mockInstance ? mockInstance.start : vi.fn(); }
  set start(v: ReturnType<typeof vi.fn>) { if (mockInstance) mockInstance.start = v; }

  get stop() { return mockInstance ? mockInstance.stop : vi.fn(); }
  set stop(v: ReturnType<typeof vi.fn>) { if (mockInstance) mockInstance.stop = v; }

  get abort() { return mockInstance ? mockInstance.abort : vi.fn(); }
  set abort(v: ReturnType<typeof vi.fn>) { if (mockInstance) mockInstance.abort = v; }

  get onresult() { return mockInstance ? mockInstance.onresult : null; }
  set onresult(v: ((event: any) => void) | null) { if (mockInstance) mockInstance.onresult = v; }

  get onerror() { return mockInstance ? mockInstance.onerror : null; }
  set onerror(v: ((event: any) => void) | null) { if (mockInstance) mockInstance.onerror = v; }

  get onend() { return mockInstance ? mockInstance.onend : null; }
  set onend(v: (() => void) | null) { if (mockInstance) mockInstance.onend = v; }

  get onstart() { return mockInstance ? mockInstance.onstart : null; }
  set onstart(v: (() => void) | null) { if (mockInstance) mockInstance.onstart = v; }

  constructor() {
    mockInstance = {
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
  }
}

describe('NativeEngine', () => {
  beforeEach(() => {
    mockInstance = null;
    window.SpeechRecognition = MockSpeechRecognition as any;
    window.webkitSpeechRecognition = undefined as any;
  });

  afterEach(() => {
    // cleanup if needed
  });

  it('isAvailable returns true when SpeechRecognition exists', async () => {
    vi.clearAllMocks();
    const engine = new NativeEngine();
    const available = await engine.isAvailable();
    expect(available).toBe(true);
  });

  it('start configures recognition with provided config', async () => {
    vi.clearAllMocks();
    const engine = new NativeEngine();

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    expect(mockInstance?.lang).toBe('de-DE');
    expect(mockInstance?.continuous).toBe(false);
    expect(mockInstance?.interimResults).toBe(true);
    expect(mockInstance?.maxAlternatives).toBe(1);
    expect(mockInstance?.start).toHaveBeenCalled();
  });

  it('onResult is called with transcript and isFinal', async () => {
    vi.clearAllMocks();
    const engine = new NativeEngine();
    const onResult = vi.fn();
    engine.onResult = onResult;

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    // Simulate recognition result
    if (mockInstance?.onresult) {
      mockInstance.onresult({
        resultIndex: 0,
        results: [
          {
            0: { transcript: 'Ich komme aus Brasilien', confidence: 0.95 },
            length: 1,
            isFinal: true,
          },
        ],
      });
    }

    expect(onResult).toHaveBeenCalledWith('Ich komme aus Brasilien', true);
  });

  it('onEnd is called when recognition ends', async () => {
    vi.clearAllMocks();
    const engine = new NativeEngine();
    const onEnd = vi.fn();
    engine.onEnd = onEnd;

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    if (mockInstance?.onend) {
      mockInstance.onend();
    }

    expect(onEnd).toHaveBeenCalled();
  });

  it('stop calls recognition.stop()', async () => {
    vi.clearAllMocks();
    const engine = new NativeEngine();

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    engine.stop();

    expect(mockInstance?.stop).toHaveBeenCalled();
  });
});
