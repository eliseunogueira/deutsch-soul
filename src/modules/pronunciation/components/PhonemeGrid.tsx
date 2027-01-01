/**
 * PhonemeGrid Component
 * Displays all phonemes in a responsive grid layout
 */

import { useState, useEffect } from 'react';
import { PHONEMES } from '../index';
import type { Phoneme } from '../types/phoneme';

interface PhonemeGridProps {
  onSelectPhoneme: (phonemeId: string) => void;
  showDetails?: boolean;
  onSelectVoice?: (voice: SpeechSynthesisVoice | null) => void;
  onBack?: () => void;
}

const difficultyStyles: Record<string, string> = {
  easy: 'bg-emerald-100 dark:bg-emerald-900 border-emerald-200 dark:border-emerald-800',
  medium: 'bg-amber-100 dark:bg-amber-900 border-amber-200 dark:border-amber-800',
  high: 'bg-orange-100 dark:bg-orange-900 border-orange-200 dark:border-orange-800',
  critical: 'bg-red-100 dark:bg-red-900 border-red-200 dark:border-red-800',
};

export function PhonemeGrid({ onSelectPhoneme, showDetails = false, onSelectVoice, onBack }: PhonemeGridProps) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  // Group phonemes by category
  const vowels = PHONEMES.filter((p: Phoneme) => p.category === 'vowel');
  const diphthongs = PHONEMES.filter((p: Phoneme) => p.category === 'diphthong');
  const consonants = PHONEMES.filter((p: Phoneme) => p.category === 'consonant');
  const allPhonemes = [...vowels, ...diphthongs, ...consonants];

  // Load voices
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    const loadVoices = () => {
      const germanVoices = window.speechSynthesis.getVoices().filter(
        (v) => v.lang.startsWith('de')
      );
      setVoices(germanVoices);
    };

    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
  }, []);

  const handleVoiceSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (onSelectVoice) {
      const voice = voices.find((v) => v.name === e.target.value) || null;
      onSelectVoice(voice);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Back Button */}
      {onBack && (
        <button
          onClick={onBack}
          className="text-sm text-[var(--color-action)] hover:underline inline-flex items-center gap-1"
        >
          ← Voltar
        </button>
      )}

      {/* Voice Selector */}
      {onSelectVoice && voices.length > 0 && (
        <div>
          <label className="block text-xs font-medium text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] mb-2">
            Voz TTS
          </label>
          <select
            onChange={handleVoiceSelect}
            className="w-full sm:w-auto rounded-xl border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-2 text-sm text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] focus:border-[var(--color-brand)] focus:outline-none"
          >
            <option value="">Automática</option>
            {voices.map((voice, i) => (
              <option key={i} value={voice.name}>{voice.name}</option>
            ))}
          </select>
        </div>
      )}

      {/* Intro */}
      <div>
        <h3 className="text-xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-2">
          Fonemas do Alemão ({allPhonemes.length} total)
        </h3>
        <p className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
          Clique em qualquer fonema para ouvir a pronúncia
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4">
        {allPhonemes.map((phoneme) => (
          <PhonemeItemCard
            key={phoneme.id}
            phoneme={phoneme}
            onClick={() => onSelectPhoneme(phoneme.id)}
          />
        ))}
      </div>
    </div>
  );
}

interface PhonemeItemCardProps {
  phoneme: Phoneme;
  onClick: () => void;
}

function PhonemeItemCard({ phoneme, onClick }: PhonemeItemCardProps) {
  const styleClass = difficultyStyles[phoneme.difficulty] || difficultyStyles.medium;

  return (
    <button
      onClick={onClick}
      className={`group relative rounded-xl border-2 p-2.5 sm:p-3 text-left transition-all duration-200 hover:shadow-md w-full ${styleClass}`}
    >
      <div className="flex justify-between items-start mb-1.5">
        <h4 className="text-xs sm:text-sm font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] leading-tight">
          {phoneme.id.replace('phoneme_', '')}
        </h4>
        <span className="px-1 py-0.5 text-xs font-medium rounded-full whitespace-nowrap">
          {phoneme.difficulty}
        </span>
      </div>

      <div className="text-center mb-1">
        <div className="text-xl sm:text-2xl font-mono font-bold text-[var(--color-brand)] dark:text-[var(--color-brand-light)]">
          {phoneme.ipa.replace(/\//g, '')}
        </div>
      </div>

      <div className="text-xs text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)] truncate">
        {phoneme.germanSpelling || phoneme.examples[0]?.word}
      </div>
    </button>
  );
}