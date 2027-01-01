/**
 * PhonemeCard Component
 * Displays a German phoneme with IPA, articulation, and examples
 */

import { useState } from 'react';
import type { Phoneme } from '../types/phoneme';
import { useAudioPlayback } from '../hooks/useAudioPlayback';

interface PhonemeCardProps {
  phoneme: Phoneme;
  showExamples?: boolean;
  onSelect?: (phoneme: Phoneme) => void;
  showBack?: boolean;
}

export const PhonemeCard: React.FC<PhonemeCardProps> = ({
  phoneme,
  showExamples = true,
  onSelect,
  showBack = false
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const { play, stop, isPlaying } = useAudioPlayback();

  const handlePlay = async () => {
    if (isPlaying) {
      stop();
    } else {
      const audioId = phoneme.examples[0]?.audioId || `phoneme-${phoneme.id}`;
      await play(audioId);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
    if (onSelect) {
      onSelect(phoneme);
    }
  };

  return (
    <div
      className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-101"
      onClick={handleFlip}
    >
      <div className="p-4 sm:p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            {phoneme.id.replace('phoneme_', '')}
          </h3>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getDifficultyColor(phoneme.difficulty)}`}>
            {phoneme.difficulty}
          </span>
        </div>

        <div className="mb-4">
          <div className="text-4xl font-mono text-blue-600 dark:text-blue-400 mb-2">
            {phoneme.ipa.replace(/\//g, '')}
          </div>
          {phoneme.germanSpelling && (
            <div className="text-lg text-gray-600 dark:text-gray-300">
              {phoneme.germanSpelling}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <button
              onClick={handlePlay}
              className="p-2 rounded-full bg-blue-100 dark:bg-blue-900 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
              aria-label={isPlaying ? 'Stop' : 'Play'}
            >
              {isPlaying ? (
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="6" cy="12" r="4" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <polygon points="6,4 6,20 20,12" />
                </svg>
              )}
            </button>
          </div>

          <div className="text-xs text-gray-500 dark:text-gray-400">
            {getCategoryLabel(phoneme.category)}
          </div>
        </div>

        {showExamples && !isFlipped && (
          <div className="border-t border-gray-200 dark:border-gray-700 pt-3">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Exemplos</h4>
            <div className="space-y-1">
              {phoneme.examples.slice(0, 3).map((example, idx) => (
                <div key={idx} className="flex justify-between text-sm">
                  <span className="text-gray-800 dark:text-gray-100">{example.word}</span>
                  <span className="text-gray-500 dark:text-gray-400">"{example.translation}"</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {isFlipped && (
          <div className="border-t border-gray-200 dark:border-gray-700 pt-3 mt-3">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-200 mb-2">Articulação</h4>
            <div className="text-sm text-gray-600 dark:text-gray-300">
              {phoneme.articulation.steps.map((step, idx) => (
                <div key={idx} className="mb-1">
                  {typeof step === 'string' ? step : step.description}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

function getDifficultyColor(difficulty: string): string {
  const colors = {
    easy: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    high: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200',
    critical: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
  };
  return colors[difficulty as keyof typeof colors] || colors.medium;
}

function getCategoryLabel(category: string): string {
  const labels = {
    vowel: 'Vogal',
    diphthong: 'Diftongo',
    consonant: 'Consoante'
  };
  return labels[category as keyof typeof labels] || category;
}