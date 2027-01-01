/**
 * PronunciationLab VoiceSelector Component
 * Integrated voice selection for the Pronunciation Lab module
 */

import { useEffect, useState } from 'react';
import { useAudioPlayback } from '../hooks/useAudioPlayback';

interface VoiceSelectorProps {
  className?: string;
  showLabel?: boolean;
}

export function PronunciationVoiceSelector({ className = '', showLabel = true }: VoiceSelectorProps) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const { voiceName, setVoiceName } = useAudioPlayback();

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    const loadGermanVoices = () => {
      const germanVoices = window.speechSynthesis.getVoices().filter(
        (v) => v.lang.startsWith('de') || v.name.toLowerCase().includes('german')
      );
      setVoices(germanVoices);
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
      <div className={`text-xs text-amber-700 ${className}`}>
        Nenhuma voz alemã encontrada
      </div>
    );
  }

  return (
    <div className={className}>
      {showLabel && (
        <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
          Voz TTS
        </label>
      )}
      <select
        value={voiceName || ''}
        onChange={(e) => setVoiceName(e.target.value || undefined)}
        className="w-full rounded-md border border-gray-300 bg-white dark:bg-gray-800 px-3 py-2 text-sm text-gray-800 dark:text-gray-200 focus:border-blue-500 focus:outline-none"
      >
        <option value="">Automática (melhor disponível)</option>
        {germanVoices.map((voice, index) => (
          <option key={index} value={voice.name}>
            {voice.name}
          </option>
        ))}
      </select>
    </div>
  );
}