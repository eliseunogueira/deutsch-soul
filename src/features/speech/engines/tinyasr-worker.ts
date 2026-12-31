// src/features/speech/engines/tinyasr-worker.ts
// Web Worker for TinyASR processing

import { TinyASR } from 'tinyasr-web';

let asr: TinyASR | null = null;
let isRecording = false;

self.onmessage = async (event: MessageEvent) => {
  const { type, modelPath, beamSize, lang: _lang } = event.data;

  switch (type) {
    case 'init':
      try {
        asr = new TinyASR();
        await asr.init(modelPath);
        asr.setBeamSize(beamSize || 4);
        self.postMessage({ type: 'ready' });
      } catch (error) {
        self.postMessage({ type: 'error', error: `Init failed: ${error}` });
      }
      break;

    case 'start':
      if (!asr) {
        self.postMessage({ type: 'error', error: 'Not initialized' });
        break;
      }

      isRecording = true;

      // In a real implementation, this would connect to MediaRecorder or AudioWorklet
      // For now, we simulate the interface
      // The actual audio capture would be handled by the main thread
      self.postMessage({ type: 'started' });
      break;

    case 'recognize':
      if (!asr || !isRecording) break;

      try {
        const { audioData } = event.data;
        const result = await asr.recognize(audioData);
        self.postMessage({
          type: 'result',
          text: result.text,
          isFinal: result.isFinal,
        });
      } catch (error) {
        self.postMessage({ type: 'error', error: `Recognition failed: ${error}` });
      }
      break;

    case 'stop':
      isRecording = false;
      self.postMessage({ type: 'end' });
      break;
  }
};

// Handle audio data from main thread
// In a full implementation, this would receive audio chunks from MediaRecorder