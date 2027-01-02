/**
 * UnitsDashboard Component
 * Displays learning units with progress tracking and navigation
 */

import { useMemo } from 'react';
import { UNITS, getUnitUnlockStatus, UNIT_MASTERY_THRESHOLD } from '../data/units';
import { usePronunciationProgress } from '../hooks/usePronunciationProgress';

interface UnitsDashboardProps {
  onUnitSelect?: (unitId: string) => void;
  showCompleted?: boolean;
  onSelectPhoneme?: (phonemeId: string) => void;
}

export function UnitsDashboard({ onUnitSelect, showCompleted = true, onSelectPhoneme }: UnitsDashboardProps) {
  const progress = usePronunciationProgress();

  const unitsWithProgress = useMemo(() => {
    return UNITS.map(unit => {
      // Get completed units for unlock calculation
      const completedUnitIds = Object.keys(progress.units || {}).filter(id =>
        progress.units[id]?.completedLessons && progress.units[id].completedLessons > 0
      );
      const isUnlocked = getUnitUnlockStatus(unit.order, completedUnitIds);

      // Calculate phonemes progress
      const phonemesInUnit = unit.phonemesFocus;
      const masteredInUnit = phonemesInUnit.filter((id: string) => progress.phonemes[id]?.recognitionAccuracy >= 80);
      const totalPhonemes = phonemesInUnit.length;
      const completion = totalPhonemes > 0 ? Math.round((masteredInUnit.length / totalPhonemes) * 100) : 0;

      return {
        ...unit,
        isUnlocked,
        completion,
        masteredPhonemes: masteredInUnit.length,
        totalPhonemes,
        dueCount: progress.units?.[unit.id]?.dueItems?.length || 0
      };
    });
  }, [progress.phonemes, progress.units]);

  return (
    <div className="space-y-4 sm:space-y-6">
      <div>
        <h3 className="text-xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-2">
          Unidades de Estudo ({unitsWithProgress.filter(u => u.isUnlocked).length} disponíveis)
        </h3>
        <p className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
          Complete as unidades anteriores para desbloquear novas
        </p>
      </div>

      <div className="space-y-4">
        {unitsWithProgress.map((unit) => {
          const isLocked = !unit.isUnlocked && unit.order !== 1;
          const isMastered = unit.completion >= UNIT_MASTERY_THRESHOLD;

          return (
            <div
              key={unit.id}
              className={`rounded-xl border-2 p-4 sm:p-6 transition-all duration-200 ${
                isLocked
                  ? 'border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900/50 opacity-60'
                  : isMastered
                    ? 'border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20'
                    : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:shadow-md'
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="text-lg font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">
                    {unit.order}. {unit.title}
                  </h4>
                  <p className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] mt-1">
                    {unit.description}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {isMastered && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 rounded-full">
                      Concluído
                    </span>
                  )}
                  {isLocked && (
                    <span className="px-2 py-0.5 text-xs font-medium bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 rounded-full">
                      Bloqueado
                    </span>
                  )}
                </div>
              </div>

              {/* Progress Bar */}
              {!isLocked && (
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-[var(--color-text-disabled)] mb-1">
                    <span>Progresso</span>
                    <span>{unit.masteredPhonemes}/{unit.totalPhonemes} fonemas</span>
                  </div>
                  <div className="h-2 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <div
                      className="h-full transition-all duration-300"
                      style={{
                        width: `${unit.completion}%`,
                        backgroundColor: unit.completion >= 80 ? '#10b981' : unit.completion >= 50 ? '#f59e0b' : '#3b82f6'
                      }}
                    />
                  </div>
                </div>
              )}

              {/* Review Items */}
              {isLocked && unit.dueCount > 0 && (
                <div className="mb-3 p-2 bg-amber-100 dark:bg-amber-900/20 rounded-lg">
                  <p className="text-xs text-amber-800 dark:text-amber-200">
                    🔔 {unit.dueCount} itens para revisar estavam por aqui
                  </p>
                </div>
              )}

              {/* Lessons Summary */}
              <div className="border-t border-neutral-200 dark:border-neutral-800 pt-3 mb-3">
                <h5 className="text-xs font-medium text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)] mb-2">
                  Lições ({unit.lessons.length})
                </h5>
                <ul className="space-y-1">
                  {unit.lessons.map((lesson, idx) => (
                    <li key={lesson.id} className="flex items-center gap-2 text-xs">
                      <span className="w-5 h-5 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-[var(--color-text-disabled)]">
                        {idx + 1}
                      </span>
                      <span className="text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
                        {lesson.title}
                      </span>
                      <span className="ml-auto text-[var(--color-text-disabled)]">
                        {lesson.estimatedMinutes}min
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <button
                onClick={() => !isLocked && onUnitSelect?.(unit.id)}
                disabled={isLocked}
                className={`w-full py-2 rounded-xl text-sm font-medium transition-colors duration-150 ${
                  isLocked
                    ? 'bg-neutral-200 dark:bg-neutral-700 text-neutral-500 cursor-not-allowed'
                    : 'bg-[var(--color-brand)] text-white hover:bg-[var(--color-brand-dark)]'
                }`}
              >
                {isLocked ? 'Unidade bloqueada' : 'Começar unidade'
              }</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}