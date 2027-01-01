/**
 * PhonemeCard Component
 * Displays a German phoneme with IPA, articulation, and examples
 * Modern premium design inspired by languagelearnershub.com
 */

import { useState } from 'react';
import type { Phoneme } from '../types/phoneme';
import { useAudioPlayback } from '../hooks/useAudioPlayback';

interface PhonemeCardProps {
  phoneme: Phoneme;
  showExamples?: boolean;
  onSelect?: (phoneme: Phoneme) => void;
  showBack?: boolean;
  onClick?: () => void;
  showDetails?: boolean;
  onClose?: () => void;
}

const difficultyColors = {
  easy: 'bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 border-emerald-200 dark:border-emerald-800',
  medium: 'bg-amber-100 dark:bg-amber-900 text-amber-800 dark:text-amber-200 border-amber-200 dark:border-amber-800',
  high: 'bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 border-orange-200 dark:border-orange-800',
  critical: 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 border-red-200 dark:border-red-800',
};

export const PhonemeCard: React.FC<PhonemeCardProps> = ({
  phoneme,
  showExamples = true,
  onSelect,
  showBack = false,
  onClick,
  showDetails = false,
  onClose,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const { play, stop, isPlaying } = useAudioPlayback();

  const handlePlay = async () => {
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

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    if (onSelect) {
      onSelect(phoneme);
    }
  };

  const handleClick = () => {
    if (onClick) {
      setIsFlipped(!isFlipped);
      onClick();
    }
  };

  // Get difficulty color
  const difficultyColor = difficultyColors[phoneme.difficulty] || difficultyColors.medium;

  return (
    <div
      className={`group relative rounded-xl border-2 transition-all duration-300 hover:shadow-lg cursor-pointer ${difficultyColor}`}
      onClick={handleClick}
    >
      {/* Inner content */}
      <div className="p-4 sm:p-5">
        {/* Header - ID and Difficulty */}
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-lg font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">
            {phoneme.id.replace('phoneme_', '')}
          </h3>
          <span className={`px-2 py-0.5 text-xs font-medium rounded-full border ${difficultyColor}`}>
            {phoneme.difficulty}
          </span>
        </div>

        {/* IPA Display - Large and centered */}
        <div className="text-center mb-3">
          <div className="text-3xl font-mono font-bold text-[var(--color-brand)] dark:text-[var(--color-brand-light)]">
            {phoneme.ipa.replace(/\//g, '')}
          </div>
          {phoneme.germanSpelling && phoneme.germanSpelling !== phoneme.ipa.replace(/\//g, '') && (
            <div className="text-base text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] mt-1">
              &quot;{phoneme.germanSpelling}&quot;
            </div>
          )}
        </div>

        {/* Audio Button */}
        <div className="flex items-center justify-center mb-3">
          <button
            onClick={handlePlay}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-neutral-900 border-2 border-[var(--color-brand)] hover:bg-[var(--color-brand-light)] dark:hover:bg-[var(--color-brand-light)] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)]"
            aria-label={isPlaying ? 'Parar' : 'Ouvir pronúncia'}
          >
            {isPlaying ? (
              <svg className="w-5 h-5 text-[var(--color-brand)]" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="6" cy="12" r="4" />
              </svg>
            ) : (
              <svg className="w-5 h-5 text-[var(--color-brand)]" fill="currentColor" viewBox="0 0 24 24">
                <polygon points="6,4 6,20 20,12" />
              </svg>
            )}
          </button>
        </div>

        {/* Category Label */}
        <div className="text-center mb-3">
          <span className="text-xs uppercase tracking-wider text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)]">
            {getCategoryLabel(phoneme.category)}
          </span>
        </div>

        {/* Examples (when not detailed view) */}
        {showExamples && !isFlipped && !showDetails && phoneme.examples.length > 0 && (
          <div className="border-t border-white/30 pt-3 mt-3">
            <h4 className="text-xs font-medium text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)] mb-2">
              Exemplos
            </h4>
            <div className="space-y-1">
              {phoneme.examples.slice(0, 2).map((example, idx) => (
                <div key={idx} className="flex justify-between text-xs">
                  <span className="font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">
                    {example.word}
                  </span>
                  <span className="text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)]">
                    &quot;{example.translation}&quot;
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Details view */}
        {showDetails && (
          <div className="border-t border-white/30 pt-3 mt-3 space-y-2">
            {phoneme.articulation.steps.map((step, idx) => (
              <p key={idx} className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
                {typeof step === 'string' ? step : step.description}
              </p>
            ))}

            <div className="mt-3 pt-2 border-t border-white/30">
              <h4 className="text-xs font-medium text-[var(--color-text-disabled)] mb-1">Exemplos:</h4>
              {phoneme.examples.map((example, idx) => (
                <div key={idx} className="flex justify-between text-xs">
                  <span className="font-medium">{example.word}</span>
                  <span className="text-[var(--color-text-disabled)]">
                    &quot;{example.translation}&quot;
                  </span>
                </div>
              ))}
            </div>

            {onClose && (
              <button
                onClick={onClose}
                className="mt-3 w-full py-1 text-xs font-medium rounded border-2 border-[var(--color-text-secondary)] text-[var(--color-text-secondary)] hover:bg-[var(--color-text-secondary)] hover:text-white transition-colors duration-150"
              >
                Fechar
              </button>
            )}
          </div>
        )}

        {/* Flipped view */}
        {isFlipped && !showDetails && !showBack && (
          <div className="border-t border-white/30 pt-3 mt-3">
            <button
              onClick={handleFlip}
              className="text-xs text-[var(--color-action)] hover:underline"
            >
              Ver menos
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

function getCategoryLabel(category: string): string {
  const labels = {
    vowel: 'Vogal',
    diphthong: 'Diftongo',
    consonant: 'Consoante'
  };
  return labels[category as keyof typeof labels] || category;
}