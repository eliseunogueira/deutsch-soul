import { useState } from 'react';
import { PHONEMES, MINIMAL_PAIRS, generateABXTest } from '../index';
import { PronunciationVoiceSelector } from '../components/VoiceSelector';
import { useAudioPlayback } from '../hooks/useAudioPlayback';
import type { Phoneme } from '../types/phoneme';
import { PerceptionExercise } from '../components/PerceptionExercise';

interface IPAChartPageProps {
  onBack?: () => void;
  onSelectPhoneme?: (phoneme: Phoneme) => void;
}

const difficultyStyles: Record<string, string> = {
  easy: 'bg-emerald-100 dark:bg-emerald-900 border-emerald-200 dark:border-emerald-800',
  medium: 'bg-amber-100 dark:bg-amber-900 border-amber-200 dark:border-amber-800',
  high: 'bg-orange-100 dark:bg-orange-900 border-orange-200 dark:border-orange-800',
  critical: 'bg-red-100 dark:bg-red-900 border-red-200 dark:border-red-800',
};

export function IPAChartPage({ onBack, onSelectPhoneme }: IPAChartPageProps) {
  const [selectedPhoneme, setSelectedPhoneme] = useState<string | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);
  const { play, stop, isPlaying } = useAudioPlayback();

  const currentPhoneme: Phoneme | undefined = PHONEMES.find((p) => p.id === selectedPhoneme);

  const handlePlay = async (phoneme: Phoneme) => {
    if (isPlaying) {
      stop();
    } else {
      const audioId = phoneme.examples[0]?.audioId || `phoneme-${phoneme.id}`;
      try {
        await play(audioId);
      } catch (error) {
        console.error('Audio playback failed:', error);
      }
    }
  };

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8">
      {/* Header with Voice Selector */}
      <header className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-2">
            Laboratório de Pronúncia
          </h1>
          <p className="text-lg text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
            Explore todos os fonemas do alemão com pronúncia nativa
          </p>
        </div>

        {onBack && (
          <button
            onClick={onBack}
            className="text-sm text-[var(--color-action)] hover:underline"
          >
            ← Voltar
          </button>
        )}
      </header>

      {/* Voice Selector */}
      <div className="bg-white dark:bg-neutral-900 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 p-4 mb-6">
        <PronunciationVoiceSelector showLabel={true} />
      </div>

      {/* Phoneme Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {PHONEMES.map((phoneme) => (
          <button
            key={phoneme.id}
            onClick={() => {
              setSelectedPhoneme(phoneme.id);
              onSelectPhoneme?.(phoneme);
            }}
            className={`group relative rounded-xl border-2 p-3 text-left transition-all duration-200 hover:shadow-md ${difficultyStyles[phoneme.difficulty]}`}
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="text-sm font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">
                {phoneme.id.replace('phoneme_', '')}
              </h4>
              <span className={`px-1.5 py-0.5 text-xs font-medium rounded-full`}>
                {phoneme.difficulty}
              </span>
            </div>

            <div className="text-center mb-1">
              <div className="text-2xl font-mono font-bold text-[var(--color-brand)] dark:text-[var(--color-brand-light)]">
                {phoneme.ipa.replace(/\//g, '')}
              </div>
              {phoneme.germanSpelling && phoneme.germanSpelling !== phoneme.ipa.replace(/\//g, '') && (
                <div className="text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] mt-1">
                  &quot;{phoneme.germanSpelling}&quot;
                </div>
              )}
            </div>

            <div className="text-xs text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)]">
              {phoneme.examples[0]?.word}
            </div>
          </button>
        ))}
      </div>

      {/* Detail View */}
      {currentPhoneme && (
        <div className="mt-8">
          <h2 className="text-2xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-4">
            {currentPhoneme.id.replace('phoneme_', '')}
          </h2>

          <div className="bg-white dark:bg-neutral-900 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 p-5">
            <div className="text-center mb-4">
              <div className="text-4xl font-mono font-bold text-[var(--color-brand)] dark:text-[var(--color-brand-light)] mb-2">
                {currentPhoneme.ipa.replace(/\//g, '')}
              </div>
              {currentPhoneme.germanSpelling && (
                <div className="text-lg text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
                  &quot;{currentPhoneme.germanSpelling}&quot;
                </div>
              )}
            </div>

            <button
              onClick={() => handlePlay(currentPhoneme)}
              className="w-full sm:w-auto flex items-center justify-center rounded-xl border-2 border-[var(--color-brand)] bg-white dark:bg-neutral-900 px-5 py-3 text-sm font-medium text-[var(--color-brand)] hover:bg-[var(--color-brand-light)] dark:hover:bg-[var(--color-brand-light)] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)]"
            >
              {isPlaying ? 'Parar' : '▶ Ouvir pronúncia'}
            </button>

            <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
              <h4 className="text-sm font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-2">
                Exemplos:
              </h4>
              <div className="space-y-1">
                {currentPhoneme.examples.map((example, idx) => (
                  <div key={idx} className="flex justify-between text-sm">
                    <span className="font-medium">{example.word}</span>
                    <span className="text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)]">
                      &quot;{example.translation}&quot;
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}