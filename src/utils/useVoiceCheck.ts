// src/utils/useVoiceCheck.ts
import { useState, useEffect } from 'react';

export function useVoiceCheck() {
    const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
    const [isPremiumVoiceAvailable, setIsPremiumVoiceAvailable] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadVoices = () => {
            const allVoices = window.speechSynthesis.getVoices();

            // Filtra apenas vozes alemãs
            const germanVoices = allVoices.filter(v => v.lang.startsWith('de'));
            setVoices(germanVoices);

            // Verifica se há vozes premium
            const hasPremiumGerman = germanVoices.some(
                (voice) =>
                    voice.name.includes('Natural') ||
                    voice.name.includes('Microsoft') ||
                    voice.name.includes('Google')
            );
            setIsPremiumVoiceAvailable(hasPremiumGerman);
            setIsLoading(false);
        };

        // Tenta carregar imediatamente
        if (window.speechSynthesis.getVoices().length > 0) {
            loadVoices();
        } else {
            // Aguarda o evento de vozes carregadas (crucial para Edge)
            window.speechSynthesis.onvoiceschanged = loadVoices;

            // Fallback: tenta novamente após 1.5s (Edge às vezes demora)
            setTimeout(loadVoices, 1500);
        }

        return () => {
            window.speechSynthesis.onvoiceschanged = null;
        };
    }, []);

    return { voices, isPremiumVoiceAvailable, isLoading };
}