/**
 * PronunciationLab VoiceSelector Component
 * Integrated voice selection for the Pronunciation Lab module
 */

import { useEffect, useState } from 'react';
import { useAudioPlayback } from '../hooks/useAudioPlayback';

interface VoiceSelectorProps {
  className?: string;
  showLabel?: boolean;
  onSelectVoice?: (voice: SpeechSynthesisVoice | null) => void;
}

export function PronunciationVoiceSelector({ className = '', showLabel = true, onSelectVoice }: VoiceSelectorProps) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const { voiceName, setVoiceName, currentVoice, availableVoices } = useAudioPlayback();

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    const loadGermanVoices = async () => {
      const allVoices = await getVoices();
      const germanVoices = allVoices.filter(
        (v) => v.lang.startsWith('de') || v.name.toLowerCase().includes('german')
      );
      setVoices(germanVoices);

      // Auto-select first German voice if none selected
      if (!voiceName && germanVoices.length > 0) {
        const defaultVoice = germanVoices[0];
        setVoiceName(defaultVoice.name);
        onSelectVoice?.(defaultVoice);
      }
    };

    loadGermanVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadGermanVoices);

    return () => {
      window.speechSynthesis.removeEventListener('voiceschanged', loadGermanVoices);
    };
  }, []);

  const germanVoices = voices;

  if (germanVoices.length === 0) {
    if (!showLabel) return null;
    return (
      <div className={`text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/20 px-3 py-2 rounded-lg ${className}`}>
        ⚠️ Nenhuma voz alemã encontrada neste dispositivo
        <br />
        <span className="opacity-75 mt-1">Instale vozes alemãs nas configurações do sistema</span>
      </div>
    );
  }

  const handleVoiceChange = (voiceName: string) => {
    setVoiceName(voiceName || undefined);
    const selectedVoice = germanVoices.find(v => v.name === voiceName) || null;
    onSelectVoice?.(selectedVoice);
  };

  return (
    <div className={className}>
      {showLabel && (
        <label className="block text-xs font-medium text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] mb-2">
          Voz de síntese (TTS)
        </label>
      )}
      <div className="relative">
        <select
          value={voiceName || ''}
          onChange={(e) => handleVoiceChange(e.target.value)}
          className="w-full rounded-xl border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-2 text-sm text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] focus:border-[var(--color-brand)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)] transition-colors duration-150"
        >
          <option value="">Automática (melhor disponível)</option>
          {germanVoices.map((voice, index) => (
            <option key={index} value={voice.name}>
              {voice.name}
            </option>
          ))}
        </select>

        {/* Checkmark for selected voice */}
        {voiceName && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-brand)]">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}

async function getVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) {
      resolve([]);
      return;
    }

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      resolve(voices);
    } else {
      window.speechSynthesis.onvoiceschanged = () => {
        resolve(window.speechSynthesis.getVoices());
      };
    }
  });
}

// Export alias for convenience
export const VoiceSelector = PronunciationVoiceSelector;