/**
 * PronunciationLabRoutes Component
 * Simple tab-based navigation without React Router
 * Matches the existing app's state-based navigation pattern
 */

import { useState } from 'react';
import { PronunciationLabHome } from '../pages/PronunciationLabHome';
import { PhonemeCard } from './PhonemeCard';
import { PerceptionExercise } from './PerceptionExercise';
import { RecordingPanel } from './RecordingPanel';
import { ProgressDashboard } from './ProgressDashboard';
import type { Phoneme } from '../types/phoneme';
import { usePronunciationProgress } from '../hooks/usePronunciationProgress';
import { useAudioPlayback } from '../hooks/useAudioPlayback';
import { PHONEMES, MINIMAL_PAIRS, generateABXTest } from '../index';

type PronunciationTab = 'home' | 'phonemes' | 'exercises' | 'record' | 'progress';

interface PronunciationLabRoutesProps {
  activeTab?: PronunciationTab;
  onTabChange?: (route: { section: 'pronunciation'; subsection: PronunciationTab }) => void;
}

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

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex border-b border-gray-200 dark:border-gray-700">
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
            className={`px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'border-b-2 border-blue-500 text-blue-600 dark:text-blue-400'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="p-6 max-h-[600px] overflow-y-auto">
        {activeTab === 'home' && (
          <PronunciationLabHome
            onSelectPhoneme={setSelectedPhoneme}
            onSelectUnit={() => {}}
            onStartExercise={setSelectedExercise}
          />
        )}

        {activeTab === 'phonemes' && selectedPhoneme && (
          <PhonemeCard
            phoneme={PHONEMES.find(p => p.id === selectedPhoneme)!}
          />
        )}

        {activeTab === 'phonemes' && !selectedPhoneme && (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Fonemas para estudar
            </h3>
            {PHONEMES.slice(0, 12).map((phoneme) => (
              <button
                key={phoneme.id}
                onClick={() => setSelectedPhoneme(phoneme.id)}
                className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow text-left"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-medium text-gray-900 dark:text-gray-100">
                      {phoneme.id.replace('phoneme_', '')}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {phoneme.germanSpelling} {phoneme.ipa.replace(/\//g, '')}
                    </div>
                  </div>
                  <span className="text-xs px-2 py-1 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200">
                    {phoneme.difficulty}
                  </span>
                </div>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'exercises' && selectedExercise ? (
          <PerceptionExercise
            test={generateABXTest(MINIMAL_PAIRS.find(p => p.id === selectedExercise)!)}
            onComplete={(answer, correct) => {
              console.log('Exercise completed:', answer, correct);
            }}
          />
        ) : activeTab === 'exercises' ? (
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Exercícios de Percepção
            </h3>
            {MINIMAL_PAIRS.slice(0, 10).map((pair) => (
              <button
                key={pair.id}
                onClick={() => setSelectedExercise(pair.id)}
                className="w-full p-3 rounded-lg border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow text-left"
              >
                <div className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                  {pair.title}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {pair.wordA.word} ↔ {pair.wordB.word}
                </div>
              </button>
            ))}
          </div>
        ) : null}

        {activeTab === 'record' && (
          <RecordingPanel />
        )}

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