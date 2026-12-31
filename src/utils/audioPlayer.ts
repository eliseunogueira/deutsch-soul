// src/utils/audioPlayer.ts
import type { AudioConfig, LearningItem } from '../types/lesson';
import { useVoiceStore } from '../store/voiceStore';

export class AudioPlayer {
  private currentAudio: HTMLAudioElement | null = null;
  private voicesReady: Promise<SpeechSynthesisVoice[]> | null = null;
  private ttsSessionId = 0; // Defesa contra eventos espúrios após cancel()

  private getVoicesReady(): Promise<SpeechSynthesisVoice[]> {
    if (this.voicesReady) return this.voicesReady;

    this.voicesReady = new Promise((resolve) => {
      if (!('speechSynthesis' in window)) {
        resolve([]);
        return;
      }

      const existing = window.speechSynthesis.getVoices();
      if (existing.length > 0) {
        resolve(existing);
        return;
      }

      let settled = false;
      let timeoutId: ReturnType<typeof setTimeout>;

      const settle = (voices: SpeechSynthesisVoice[]) => {
        if (settled) return;
        settled = true;
        clearTimeout(timeoutId); // <-- CORREÇÃO: Limpa o timeout se resolver antes
        window.speechSynthesis.removeEventListener('voiceschanged', handler);
        resolve(voices);
      };

      const handler = () => settle(window.speechSynthesis.getVoices());
      window.speechSynthesis.addEventListener('voiceschanged', handler);

      timeoutId = setTimeout(() => {
        window.speechSynthesis.removeEventListener('voiceschanged', handler);
        settle(window.speechSynthesis.getVoices());
      }, 1500);
    });

    return this.voicesReady;
  }

  async play(item: LearningItem): Promise<void> {
    if (item.audio.fileUrl) {
      return this.playFile(item.audio.fileUrl);
    }
    if (item.audio.tts?.enabled) {
      const voiceName = useVoiceStore.getState().voiceName || item.audio.tts.voiceName || undefined;
      return this.playTTS({ ...item.audio.tts, voiceName }, item.german);
    }
    console.warn(`[AudioPlayer] Áudio indisponível para o item ${item.id}`);
  }

  private playFile(url: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.stop();

      const audio = new Audio(url);
      this.currentAudio = audio;

      const cleanup = () => {
        audio.removeEventListener('ended', onEnded);
        audio.removeEventListener('error', onError);
        if (this.currentAudio === audio) {
          this.currentAudio = null;
        }
      };

      const onEnded = () => {
        cleanup();
        resolve();
      };

      const onError = () => {
        cleanup();
        reject(new Error(`Falha ao reproduzir áudio: ${url}`));
      };

      audio.addEventListener('ended', onEnded);
      audio.addEventListener('error', onError);

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          cleanup();
          reject(
            new Error(`Reprodução bloqueada pelo navegador: ${error.message}`),
          );
        });
      }
    });
  }

  private async playTTS(
    config: NonNullable<AudioConfig['tts']>,
    fallbackText: string,
  ): Promise<void> {
    if (!('speechSynthesis' in window)) {
      throw new Error('Web Speech API não suportada neste navegador.');
    }

    this.stop();

    const voices = await this.getVoicesReady();
    const sessionId = ++this.ttsSessionId; // Nova sessão a cada chamada

    const utterance = new SpeechSynthesisUtterance(config.text ?? fallbackText);
    utterance.lang = config.lang ?? 'de-DE';
    utterance.rate = config.rate ?? 0.85;

    let selectedVoice: SpeechSynthesisVoice | undefined;
    if (config.voiceName) {
      selectedVoice = voices.find((v) => v.name === config.voiceName);
      if (!selectedVoice) {
        console.warn(
          `[AudioPlayer] Voz "${config.voiceName}" não encontrada. Buscando fallback.`,
        );
      }
    }
    if (!selectedVoice) {
      selectedVoice = voices.find((v) => v.lang.startsWith('de'));
    }
    if (selectedVoice) utterance.voice = selectedVoice;

    return new Promise((resolve, reject) => {
      utterance.onend = () => {
        if (this.ttsSessionId !== sessionId) return resolve(); // Sessão obsoleta
        resolve();
      };
      utterance.onerror = (event) => {
        if (this.ttsSessionId !== sessionId) return resolve(); // Sessão obsoleta
        if (event.error === 'canceled' || event.error === 'interrupted') {
          resolve();
        } else {
          reject(new Error(`Erro no TTS: ${event.error}`));
        }
      };
      window.speechSynthesis.speak(utterance);
    });
  }

  stop(): void {
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
      } catch {
        /* noop */
      }
      this.currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      this.ttsSessionId++; // Invalida qualquer utterance pendente antes do cancel
      window.speechSynthesis.cancel();
    }
  }
}

export const audioPlayer = new AudioPlayer();
