/**
 * PronunciationLabRoutes Component
 * Simple tab-based navigation without React Router
 * Matches the existing app's state-based navigation pattern
 */

import { useState } from 'react';
import { PronunciationLabHome } from '../pages/PronunciationLabHome';
import { PerceptionExercise } from './PerceptionExercise';
import { RecordingPanel } from './RecordingPanel';
import { ProgressDashboard } from './ProgressDashboard';
import { RecordingExercise } from './RecordingExercise';
import type { Phoneme } from '../types/phoneme';
import { usePronunciationProgress } from '../hooks/usePronunciationProgress';
import { useAudioPlayback } from '../hooks/useAudioPlayback';
import { PHONEMES, MINIMAL_PAIRS, generateABXTest } from '../index';

type PronunciationTab = 'home' | 'phonemes' | 'exercises' | 'record' | 'progress';

interface PronunciationLabRoutesProps {
  activeTab?: PronunciationTab;
  onTabChange?: (route: { section: 'pronunciation'; subsection: PronunciationTab }) => void;
}

const difficultyStyles: Record<string, string> = {
  easy: 'bg-emerald-100 dark:bg-emerald-900 border-emerald-200 dark:border-emerald-800',
  medium: 'bg-amber-100 dark:bg-amber-900 border-amber-200 dark:border-amber-800',
  high: 'bg-orange-100 dark:bg-orange-900 border-orange-200 dark:border-orange-800',
  critical: 'bg-red-100 dark:bg-red-900 border-red-200 dark:border-red-800',
};

export const PronunciationLabRoutes: React.FC<PronunciationLabRoutesProps> = ({
  activeTab = 'home',
  onTabChange
}) => {
  const [selectedPhoneme, setSelectedPhoneme] = useState<string | null>(null);
  const [selectedExercise, setSelectedExercise] = useState<string | null>(null);

  const progress = usePronunciationProgress();
  const audio = useAudioPlayback();

  const totalPhonemes = Object.keys(progress.phonemes).length;
  const mastered = Object.keys(progress.phonemes).filter(id =>
    progress.phonemes[id].recognitionAccuracy >= 80
  );
  const masteryPercentage = totalPhonemes > 0
    ? Math.round((mastered.length / totalPhonemes) * 100)
    : 0;

  const handleTabChange = (tab: PronunciationTab) => {
    setSelectedPhoneme(null);
    setSelectedExercise(null);
    onTabChange?.({ section: 'pronunciation', subsection: tab });
  };

  // Get phoneme by ID
  const currentPhoneme: Phoneme | undefined = PHONEMES.find((p) => p.id === selectedPhoneme);

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 shadow-lg overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex border-b border-neutral-200 dark:border-neutral-800">
        {[
          { id: 'home', label: 'Início' },
          { id: 'phonemes', label: 'Fonemas' },
          { id: 'exercises', label: 'Exercícios' },
          { id: 'record', label: 'Gravar' },
          { id: 'progress', label: 'Progresso' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => handleTabChange(tab.id as PronunciationTab)}
            className={`px-4 py-3 text-sm font-medium transition-colors relative ${
              activeTab === tab.id
                ? 'border-b-2 border-[var(--color-brand)] text-[var(--color-brand)] dark:text-[var(--color-brand-light)]'
                : 'text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] hover:text-[var(--color-text-main)] dark:hover:text-[var(--color-text-primary)]'
            }`}
          >
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 w-full h-1 bg-[var(--color-brand)]"></div>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-4 sm:p-6 lg:p-8 w-full overflow-y-auto">
        {activeTab === 'home' && (
          <PronunciationLabHome
            onSelectPhoneme={setSelectedPhoneme}
            onSelectUnit={() => {}}
            onStartExercise={setSelectedExercise}
          />
        )}

        {activeTab === 'phonemes' && !selectedPhoneme && (
          <PhonemeGridView onPhonemeSelect={setSelectedPhoneme} />
        )}

        {activeTab === 'phonemes' && currentPhoneme && (
          <PhonemeDetailView phoneme={currentPhoneme} onBack={() => setSelectedPhoneme(null)} />
        )}

        {activeTab === 'exercises' && selectedExercise ? (
          <PerceptionExercise
            test={generateABXTest(MINIMAL_PAIRS.find(p => p.id === selectedExercise)!)}
            onComplete={(answer, correct) => {
              console.log('Exercise completed:', answer, correct);
            }}
          />
        ) : activeTab === 'exercises' ? (
          <ExercisesGridView onExerciseSelect={setSelectedExercise} />
        ) : null}

        {activeTab === 'record' && selectedPhoneme && currentPhoneme ? (
          <RecordingExercise
            phoneme={currentPhoneme}
            onBack={() => setSelectedPhoneme(null)}
            onComplete={(score) => {
              console.log('Recording complete, score:', score);
            }}
          />
        ) : activeTab === 'record' ? (
          <PhonemeGridView onPhonemeSelect={setSelectedPhoneme} />
        ) : null}

        {activeTab === 'progress' && (
          <ProgressDashboard
            dueItems={progress.duePhonemes}
            onPhonemeSelect={setSelectedPhoneme}
          />
        )}
      </div>
    </div>
  );
};

// Phoneme GridView with all phonemes
function PhonemeGridView({ onPhonemeSelect }: { onPhonemeSelect: (id: string) => void }) {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h3 className="text-xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-2">
          Fonemas do Alemão ({phonemes.length} total)
        </h3>
        <p className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
          Clique em qualquer fonema para ouvir a pronúncia
        </p>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-3 sm:gap-4">
        {phonemes.map((phoneme) => (
          <button
            key={phoneme.id}
            onClick={() => onPhonemeSelect(phoneme.id)}
            className={`group relative rounded-xl border-2 p-2.5 sm:p-3 text-left transition-all duration-200 hover:shadow-md w-full ${difficultyStyles[phoneme.difficulty]}`}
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
        ))}
      </div>
    </div>
  );
}

// Phoneme Detail View
function PhonemeDetailView({ phoneme, onBack }: { phoneme: Phoneme; onBack: () => void }) {
  const { play, stop, isPlaying } = useAudioPlayback();

  const handlePlay = async () => {
    const audioId = phoneme.examples[0]?.audioId || `phoneme-${phoneme.id}`;
    try {
      if (isPlaying) {
        stop();
        // Wait a moment for speechSynthesis to reset
        await new Promise(resolve => setTimeout(resolve, 100));
      }
      await play(audioId);
    } catch (error) {
      console.error('Audio playback failed:', error);
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <button
        onClick={onBack}
        className="text-sm text-[var(--color-action)] hover:underline inline-flex items-center gap-1"
      >
        ← Voltar aos fonemas
      </button>

      <div className="bg-white dark:bg-neutral-900 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 p-4 sm:p-6 lg:p-8">
        <h3 className="text-lg sm:text-xl font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-3">
          {phoneme.id.replace('phoneme_', '')}
        </h3>

        <div className="text-center mb-4">
          <div className="text-3xl sm:text-4xl md:text-5xl font-mono font-bold text-[var(--color-brand)] dark:text-[var(--color-brand-light)] mb-2">
            {phoneme.ipa.replace(/\//g, '')}
          </div>
          {phoneme.germanSpelling && phoneme.germanSpelling !== phoneme.ipa.replace(/\//g, '') && (
            <div className="text-base sm:text-lg text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
              &quot;{phoneme.germanSpelling}&quot;
            </div>
          )}
        </div>

        <button
          onClick={handlePlay}
          className="w-full sm:w-auto flex items-center justify-center rounded-xl border-2 border-[var(--color-brand)] bg-white dark:bg-neutral-900 px-4 sm:px-5 py-2.5 sm:py-3 text-sm font-medium text-[var(--color-brand)] hover:bg-[var(--color-brand-light)] dark:hover:bg-[var(--color-brand-light)] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)]"
        >
          {isPlaying ? 'Parar' : '▶ Ouvir pronúncia'}
        </button>

        <div className="mt-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
          <h4 className="text-sm font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-2">
            Exemplos:
          </h4>
          <div className="space-y-1">
            {phoneme.examples.map((example, idx) => (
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
  );
}

// Exercises Grid View
function ExercisesGridView({ onExerciseSelect }: { onExerciseSelect: (id: string) => void }) {
  return (
    <div className="space-y-3">
      <h3 className="text-xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-4">
        Exercícios de Percepção
      </h3>
      <div className="space-y-2">
        {MINIMAL_PAIRS.slice(0, 10).map((pair) => (
          <button
            key={pair.id}
            onClick={() => onExerciseSelect(pair.id)}
            className="w-full p-3 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:shadow-md transition-all duration-150 text-left"
          >
            <div className="font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-1">
              {pair.title}
            </div>
            <div className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
              {pair.wordA.word} ↔ {pair.wordB.word}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Import phonemes for the grid (local reference)
const phonemes = PHONEMES;