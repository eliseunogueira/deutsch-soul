// src/features/speech/engines/TinyASREngine.test.ts
import { describe, it, expect } from 'vitest';
import { TinyASREngine } from './TinyASREngine';

describe('TinyASREngine', () => {
  it('returns name correctly', () => {
    const engine = new TinyASREngine();
    expect(engine.name).toBe('tinyasr');
  });

  it('reports available but will fail on start', async () => {
    const engine = new TinyASREngine();
    const available = await engine.isAvailable();
    expect(available).toBe(true);
  });

  it('throws error when start is called', async () => {
    const engine = new TinyASREngine();
    await expect(engine.start({
      lang: 'de-DE',
      continuous: false,
      interimResults: true,
    })).rejects.toThrow('TinyASR engine is currently not available');
  });

  it('stop works without error', () => {
    const engine = new TinyASREngine();
    engine.stop(); // Should not throw
    expect(true).toBe(true);
  });
});
