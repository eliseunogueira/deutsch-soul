// src/features/speech/engines/FirefoxOnDeviceEngine.test.ts
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { FirefoxOnDeviceEngine } from './FirefoxOnDeviceEngine';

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
class MockFirefoxSpeechRecognition {
  static available = vi.fn();
  static install = vi.fn();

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

describe('FirefoxOnDeviceEngine', () => {
  beforeEach(() => {
    mockInstance = null;
    MockFirefoxSpeechRecognition.available.mockReset();
    MockFirefoxSpeechRecognition.install.mockReset();
    (window as any).FirefoxOnDeviceSpeechRecognition = MockFirefoxSpeechRecognition;
  });

  afterEach(() => {
    // cleanup if needed
  });

  it('isAvailable returns true when SpeechRecognition.available() returns true', async () => {
    MockFirefoxSpeechRecognition.available.mockResolvedValue(true);

    const engine = new FirefoxOnDeviceEngine();
    const available = await engine.isAvailable();

    expect(available).toBe(true);
    expect(MockFirefoxSpeechRecognition.available).toHaveBeenCalled();
  });

  it('isAvailable returns false when SpeechRecognition.available() returns false', async () => {
    MockFirefoxSpeechRecognition.available.mockResolvedValue(false);

    const engine = new FirefoxOnDeviceEngine();
    const available = await engine.isAvailable();

    expect(available).toBe(false);
  });

  it('isAvailable returns false when SpeechRecognition has no available() method', async () => {
    class MockNoAvailable {
      lang = '';
      continuous = false;
      interimResults = false;
      maxAlternatives = 1;
      start = vi.fn();
      stop = vi.fn();
      abort = vi.fn();
      onresult = null;
      onerror = null;
      onend = null;
      onstart = null;
    }

    (window as any).FirefoxOnDeviceSpeechRecognition = MockNoAvailable;

    const engine = new FirefoxOnDeviceEngine();
    const available = await engine.isAvailable();

    expect(available).toBe(false);
  });

  it('isAvailable returns false when window.SpeechRecognition is undefined', async () => {
    (window as any).FirefoxOnDeviceSpeechRecognition = undefined;

    const engine = new FirefoxOnDeviceEngine();
    const available = await engine.isAvailable();

    expect(available).toBe(false);
  });

  it('start calls install("de") when model not available', async () => {
    MockFirefoxSpeechRecognition.available.mockResolvedValue(false);
    MockFirefoxSpeechRecognition.install.mockResolvedValue(undefined);

    const engine = new FirefoxOnDeviceEngine();
    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    expect(MockFirefoxSpeechRecognition.install).toHaveBeenCalledWith('de');
  });

  it('start does not call install when model already available', async () => {
    MockFirefoxSpeechRecognition.available.mockResolvedValue(true);

    const engine = new FirefoxOnDeviceEngine();
    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    expect(MockFirefoxSpeechRecognition.install).not.toHaveBeenCalled();
  });

  it('start configures recognition with provided config', async () => {
    MockFirefoxSpeechRecognition.available.mockResolvedValue(true);

    const engine = new FirefoxOnDeviceEngine();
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
    MockFirefoxSpeechRecognition.available.mockResolvedValue(true);

    const engine = new FirefoxOnDeviceEngine();
    const onResult = vi.fn();
    engine.onResult = onResult;

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    const mockEvent = {
      resultIndex: 0,
      results: [
        {
          0: { transcript: 'Ich wohne in Berlin', confidence: 0.92 },
          length: 1,
          isFinal: true,
        },
      ],
    };

    if (mockInstance?.onresult) {
      mockInstance.onresult(mockEvent);
    }

    expect(onResult).toHaveBeenCalledWith('Ich wohne in Berlin', true);
  });

  it('onEnd is called when recognition ends', async () => {
    MockFirefoxSpeechRecognition.available.mockResolvedValue(true);

    const engine = new FirefoxOnDeviceEngine();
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
    MockFirefoxSpeechRecognition.available.mockResolvedValue(true);

    const engine = new FirefoxOnDeviceEngine();

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    engine.stop();

    expect(mockInstance?.stop).toHaveBeenCalled();
  });
});
