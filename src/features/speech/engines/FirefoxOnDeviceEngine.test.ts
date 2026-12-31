// src/features/speech/engines/FirefoxOnDeviceEngine.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { FirefoxOnDeviceEngine } from './FirefoxOnDeviceEngine';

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

class MockFirefoxSpeechRecognition {
  static available = vi.fn();
  static install = vi.fn();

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

beforeEach(() => {
  OriginalSpeechRecognition = global.SpeechRecognition;
  global.SpeechRecognition = MockFirefoxSpeechRecognition;
  vi.clearAllMocks();
});

afterEach(() => {
  global.SpeechRecognition = OriginalSpeechRecognition;
});

describe('FirefoxOnDeviceEngine', () => {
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

    global.SpeechRecognition = MockNoAvailable as any;

    const engine = new FirefoxOnDeviceEngine();
    const available = await engine.isAvailable();

    expect(available).toBe(false);
  });

  it('isAvailable returns false when window.SpeechRecognition is undefined', async () => {
    global.SpeechRecognition = undefined as any;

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

    expect(mockInstance.lang).toBe('de-DE');
    expect(mockInstance.continuous).toBe(false);
    expect(mockInstance.interimResults).toBe(true);
    expect(mockInstance.maxAlternatives).toBe(1);
    expect(mockInstance.start).toHaveBeenCalled();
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

    if (mockInstance.onresult) {
      mockInstance.onresult(mockEvent);
    }

    expect(onResult).toHaveBeenCalledWith('Ich wohne in Berlin', true);
  });

  it('onError is called with error', async () => {
    MockFirefoxSpeechRecognition.available.mockResolvedValue(true);

    const engine = new FirefoxOnDeviceEngine();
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
    MockFirefoxSpeechRecognition.available.mockResolvedValue(true);

    const engine = new FirefoxOnDeviceEngine();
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
    MockFirefoxSpeechRecognition.available.mockResolvedValue(true);

    const engine = new FirefoxOnDeviceEngine();

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    engine.stop();

    expect(mockInstance.stop).toHaveBeenCalled();
  });
});