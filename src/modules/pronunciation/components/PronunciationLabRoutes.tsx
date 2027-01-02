/**
 * PronunciationLabRoutes Component
 * Simple tab-based navigation without React Router
 * Matches the existing app's state-based navigation pattern
 */

import { useState } from 'react';
import { PronunciationLabHome } from '../pages/PronunciationLabHome';
import { PerceptionExercise } from './PerceptionExercise';
import { ProgressDashboard } from './ProgressDashboard';
import { RecordingExercise } from './RecordingExercise';
import { ListeningRecognitionExercise } from './ListeningRecognitionExercise';
import { WrittenProductionExercise } from './WrittenProductionExercise';
import { ContextMatchingExercise } from './ContextMatchingExercise';
import { ErrorCorrectionExercise } from './ErrorCorrectionExercise';
import { RecallExercise } from './RecallExercise';
import { UnitsDashboard } from './UnitsDashboard';
import type { Phoneme } from '../types/phoneme';
import type { ProductionExercise } from '../types/exercises';
import { usePronunciationProgress } from '../hooks/usePronunciationProgress';
import { useAudioPlayback } from '../hooks/useAudioPlayback';
import { PHONEMES, MINIMAL_PAIRS, generateABXTest, LISTENING_EXERCISES, PRODUCTION_EXERCISES, CONTEXT_EXERCISES, ERROR_CORRECTION_EXERCISES, RECALL_EXERCISES, UNITS } from '../index';
import { getUnitUnlockStatus } from '../data/units';

type PronunciationTab = 'home' | 'units' | 'phonemes' | 'exercises' | 'record' | 'progress';

type ExerciseSubType = 'listening' | 'translation' | 'context' | 'error-correction' | 'recall' | 'perception';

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
  const [selectedExerciseType, setSelectedExerciseType] = useState<ExerciseSubType | null>(null);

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
    setSelectedExerciseType(null);
    onTabChange?.({ section: 'pronunciation', subsection: tab });
  };

  // Get phoneme by ID
  const currentPhoneme: Phoneme | undefined = PHONEMES.find((p) => p.id === selectedPhoneme);

  // Função auxiliar para obter próximo exercício de um tipo
  const getNextExercise = (type: ExerciseSubType, currentId: string | null): string | null => {
    const exercises: Record<ExerciseSubType, string[]> = {
      listening: LISTENING_EXERCISES.map(e => e.id),
      translation: PRODUCTION_EXERCISES.map(e => e.id),
      context: CONTEXT_EXERCISES.map(e => e.id),
      'error-correction': ERROR_CORRECTION_EXERCISES.map(e => e.id),
      recall: RECALL_EXERCISES.map(e => e.id),
      perception: MINIMAL_PAIRS.map(p => p.id)
    };

    const list = exercises[type];
    if (!list || !currentId) return list[0] || null;

    const currentIndex = list.indexOf(currentId);
    const nextIndex = (currentIndex + 1) % list.length;
    return list[nextIndex];
  };

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 shadow-lg overflow-hidden">
      {/* Tab Navigation */}
      <div className="flex border-b border-neutral-200 dark:border-neutral-800">
        {[
          { id: 'home', label: 'Início' },
          { id: 'units', label: 'Unidades' },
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

        {activeTab === 'units' && (
          <UnitsDashboard
            onUnitSelect={(unitId) => {
              // Navigate to phonemes filtered by unit
              const unit = UNITS.find(u => u.id === unitId);
              if (unit && unit.phonemesFocus.length > 0 && onTabChange) {
                setSelectedPhoneme(unit.phonemesFocus[0]);
                onTabChange({ section: 'pronunciation', subsection: 'phonemes' });
              }
            }}
          />
        )}

        {activeTab === 'phonemes' && !selectedPhoneme && (
          <PhonemeGridView onPhonemeSelect={setSelectedPhoneme} />
        )}

        {activeTab === 'phonemes' && currentPhoneme && (
          <PhonemeDetailView phoneme={currentPhoneme} onBack={() => setSelectedPhoneme(null)} />
        )}

        {activeTab === 'exercises' && (
          selectedExerciseType === 'listening' && selectedExercise ? (
            <ListeningRecognitionExercise
              key={selectedExercise}
              exercise={LISTENING_EXERCISES.find(e => e.id === selectedExercise)!}
              onComplete={(answer, correct) => {
                console.log('Listening exercise completed:', answer, correct);
              }}
              onNext={() => setSelectedExercise(getNextExercise('listening', selectedExercise))}
            />
          ) : selectedExerciseType === 'translation' && selectedExercise ? (
            <WrittenProductionExercise
              key={selectedExercise}
              exercise={PRODUCTION_EXERCISES.find(e => e.id === selectedExercise)! as ProductionExercise}
              onComplete={(answer, correct) => {
                console.log('Translation exercise completed:', answer, correct);
              }}
              onNext={() => setSelectedExercise(getNextExercise('translation', selectedExercise))}
            />
          ) : selectedExerciseType === 'context' && selectedExercise ? (
            <ContextMatchingExercise
              key={selectedExercise}
              exercise={CONTEXT_EXERCISES.find(e => e.id === selectedExercise)!}
              onComplete={(selectedIndex, correct) => {
                console.log('Context exercise completed:', selectedIndex, correct);
              }}
              onNext={() => setSelectedExercise(getNextExercise('context', selectedExercise))}
            />
          ) : selectedExerciseType === 'error-correction' && selectedExercise ? (
            <ErrorCorrectionExercise
              key={selectedExercise}
              exercise={ERROR_CORRECTION_EXERCISES.find(e => e.id === selectedExercise)!}
              onComplete={(selections, correct) => {
                console.log('Error correction exercise completed:', selections, correct);
              }}
              onNext={() => setSelectedExercise(getNextExercise('error-correction', selectedExercise))}
            />
          ) : selectedExerciseType === 'recall' && selectedExercise ? (
            <RecallExercise
              key={selectedExercise}
              exercise={RECALL_EXERCISES.find(e => e.id === selectedExercise)!}
              onComplete={(userInput, correct) => {
                console.log('Recall exercise completed:', userInput, correct);
              }}
              onNext={() => setSelectedExercise(getNextExercise('recall', selectedExercise))}
            />
          ) : selectedExerciseType === 'perception' && selectedExercise ? (
            <PerceptionExercise
              key={selectedExercise}
              test={generateABXTest(MINIMAL_PAIRS.find(p => p.id === selectedExercise)!)}
              onComplete={(answer, correct) => {
                console.log('Perception exercise completed:', answer, correct);
              }}
              onNext={() => setSelectedExercise(getNextExercise('perception', selectedExercise))}
            />
          ) : (
            <ExerciseTypeSelector
              onSelectType={(type) => {
                setSelectedExerciseType(type);
                // Select first exercise of that type
                switch (type) {
                  case 'listening':
                    setSelectedExercise(LISTENING_EXERCISES[0]?.id || null);
                    break;
                  case 'translation':
                    setSelectedExercise(PRODUCTION_EXERCISES[0]?.id || null);
                    break;
                  case 'context':
                    setSelectedExercise(CONTEXT_EXERCISES[0]?.id || null);
                    break;
                  case 'error-correction':
                    setSelectedExercise(ERROR_CORRECTION_EXERCISES[0]?.id || null);
                    break;
                  case 'recall':
                    setSelectedExercise(RECALL_EXERCISES[0]?.id || null);
                    break;
                  case 'perception':
                    setSelectedExercise(MINIMAL_PAIRS[0]?.id || null);
                    break;
                }
              }}
            />
          )
        )}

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

// Exercise Type Selector
interface ExerciseTypeSelectorProps {
  onSelectType: (type: ExerciseSubType) => void;
}

const EXERCISE_TYPES: Array<{ id: ExerciseSubType; label: string; description: string; icon: string }> = [
  { id: 'listening', label: 'Ouvir', description: 'Reconheça palavras ou frases', icon: '👂' },
  { id: 'translation', label: 'Traduzir', description: 'Digite a tradução correta', icon: '📝' },
  { id: 'context', label: 'Contexto', description: 'Associe à situação correta', icon: '🎭' },
  { id: 'error-correction', label: 'Corrigir', description: 'Identifique e corrija erros', icon: '✏️' },
  { id: 'recall', label: 'Recordar', description: 'Lembre-se com pistas', icon: '🧠' },
  { id: 'perception', label: 'Percepção', description: 'Testes ABX e identificação', icon: '🎯' }
];

function ExerciseTypeSelector({ onSelectType }: ExerciseTypeSelectorProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-4">
        Escolha o tipo de exercício
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {EXERCISE_TYPES.map((type) => (
          <button
            key={type.id}
            onClick={() => onSelectType(type.id)}
            className="w-full p-4 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:shadow-md transition-all duration-150 text-left"
          >
            <div className="text-2xl mb-2">{type.icon}</div>
            <div className="font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-1">
              {type.label}
            </div>
            <div className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
              {type.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// Import phonemes for the grid (local reference)
const phonemes = PHONEMES;