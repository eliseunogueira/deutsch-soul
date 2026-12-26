// src/utils/audioService.ts

export class AudioService {
    private voices: SpeechSynthesisVoice[] = [];
    private isLoaded = false;
    private loadCallbacks: Array<() => void> = [];

    constructor() {
        this.initVoices();
    }

    private initVoices() {
        // Tenta carregar imediatamente
        const loadVoices = () => {
            const allVoices = window.speechSynthesis.getVoices();
            this.voices = allVoices.filter(v => v.lang.startsWith('de'));

            if (this.voices.length > 0) {
                this.isLoaded = true;
                // Notifica todos os callbacks
                this.loadCallbacks.forEach(cb => cb());
                this.loadCallbacks = [];
            }
        };

        // Primeira tentativa
        loadVoices();

        // Se ainda não carregou, aguarda o evento
        if (!this.isLoaded) {
            if (window.speechSynthesis.onvoiceschanged !== undefined) {
                window.speechSynthesis.onvoiceschanged = loadVoices;
            }

            // Fallback: tenta novamente após delays progressivos
            setTimeout(loadVoices, 100);
            setTimeout(loadVoices, 500);
            setTimeout(loadVoices, 1000);
            setTimeout(loadVoices, 2000);
        }
    }

    public onVoicesLoaded(callback: () => void) {
        if (this.isLoaded) {
            callback();
        } else {
            this.loadCallbacks.push(callback);
        }
    }

    public getVoices(): SpeechSynthesisVoice[] {
        return this.voices;
    }

    public isReady(): boolean {
        return this.isLoaded;
    }

    public speak(text: string, voice?: SpeechSynthesisVoice | null) {
        if (!('speechSynthesis' in window)) {
            console.warn('Speech Synthesis não suportado neste navegador');
            return;
        }

        // Cancela qualquer fala anterior
        window.speechSynthesis.cancel();

        // Pequeno delay para garantir que o cancel foi processado
        setTimeout(() => {
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'de-DE';
            utterance.rate = 0.9; // Um pouco mais lento para clareza
            utterance.pitch = 1.0;

            if (voice) {
                utterance.voice = voice;
            }

            // Event handlers para debug
            utterance.onstart = () => {
                console.log('Áudio iniciado:', text);
            };

            utterance.onerror = (event) => {
                console.error('Erro na reprodução de áudio:', event.error);
            };

            window.speechSynthesis.speak(utterance);
        }, 100);
    }

    public stop() {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
    }
}

// Exporta uma instância única (mais simples que Singleton complexo)
export const audioService = new AudioService();