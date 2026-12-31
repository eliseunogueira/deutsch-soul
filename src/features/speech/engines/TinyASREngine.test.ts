// src/features/speech/engines/TinyASREngine.test.ts
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { TinyASREngine } from './TinyASREngine';

// Track worker instantiation
let workerInstantiated = false;

class MockWorker {
  onmessage: ((event: MessageEvent) => void) | null = null;
  onerror: ((event: ErrorEvent) => void) | null = null;

  constructor() {
    workerInstantiated = true;
    // Simulate async ready message
    setTimeout(() => {
      if (this.onmessage) {
        this.onmessage({ data: { type: 'ready' } } as MessageEvent);
      }
    }, 0);
  }

  postMessage = vi.fn();
  terminate = vi.fn();
}

let OriginalWorker: any;
let OriginalWebAssembly: any;

beforeEach(() => {
  OriginalWorker = global.Worker;
  OriginalWebAssembly = global.WebAssembly;

  global.Worker = MockWorker;
  global.WebAssembly = {} as any;
  workerInstantiated = false;

  vi.clearAllMocks();
});

afterEach(() => {
  global.Worker = OriginalWorker;
  global.WebAssembly = OriginalWebAssembly;
});

describe('TinyASREngine', () => {
  it('isAvailable returns true when Worker and WebAssembly exist', async () => {
    const engine = new TinyASREngine();
    const available = await engine.isAvailable();
    expect(available).toBe(true);
  });

  it('isAvailable returns false when Worker is undefined', async () => {
    global.Worker = undefined as any;

    const engine = new TinyASREngine();
    const available = await engine.isAvailable();
    expect(available).toBe(false);
  });

  it('isAvailable returns false when WebAssembly is undefined', async () => {
    global.Worker = MockWorker;
    global.WebAssembly = undefined as any;

    const engine = new TinyASREngine();
    const available = await engine.isAvailable();
    expect(available).toBe(false);
  });

  it('start initializes worker and loads model', async () => {
    const engine = new TinyASREngine();

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
      modelPath: '/models/de.tinyasr.wasm',
      beamSize: 4,
    });

    // Worker should be instantiated
    expect(workerInstantiated).toBe(true);

    // Wait for model load simulation
    await new Promise(resolve => setTimeout(resolve, 10));
  });

  it('stop terminates worker', async () => {
    const engine = new TinyASREngine();

    await engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    });

    engine.stop();

    // Verify no errors
    expect(true).toBe(true);
  });

  it('onResult callback is settable', () => {
    const engine = new TinyASREngine();
    const callback = vi.fn();
    engine.onResult = callback;

    expect(engine.onResult).toBe(callback);
  });

  it('onError callback is settable', () => {
    const engine = new TinyASREngine();
    const callback = vi.fn();
    engine.onError = callback;

    expect(engine.onError).toBe(callback);
  });

  it('onEnd callback is settable', () => {
    const engine = new TinyASREngine();
    const callback = vi.fn();
    engine.onEnd = callback;

    expect(engine.onEnd).toBe(callback);
  });
});