/**
 * ProgressDashboard Component
 * Displays pronunciation lab progress with charts and statistics
 */

import { usePronunciationProgress, usePhonemeProgress } from '../hooks/usePronunciationProgress';
import type { PhonemeProgress } from '../types/progress';

interface ProgressDashboardProps {
  showDetails?: boolean;
  maxItems?: number;
  dueItems?: PhonemeProgress[];
  onPhonemeSelect?: (phonemeId: string) => void;
}

export const ProgressDashboard: React.FC<ProgressDashboardProps> = ({
  showDetails = true,
  maxItems = 10,
  dueItems,
  onPhonemeSelect
}) => {
  const progress = usePronunciationProgress();

  const totalPhonemes = progress.phonemes;
  const mastered = Object.keys(totalPhonemes).filter(id =>
    totalPhonemes[id].recognitionAccuracy >= 80
  );
  const masteryPercentage = Object.keys(totalPhonemes).length > 0
    ? (mastered.length / Object.keys(totalPhonemes).length) * 100
    : 0;

  const totalTimeMinutes = progress.totalStudyTime / 60;

  // Use dueItems prop if provided, otherwise use from store
  const itemsToReview = dueItems ?? progress.duePhonemes;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Progresso
        </h2>
        <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
          {progress.sessionCount}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="text-center p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
          <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {mastered.length}
          </div>
          <div className="text-sm text-blue-700 dark:text-blue-300">
            Fonemas dominados
          </div>
        </div>

        <div className="text-center p-4 bg-green-50 dark:bg-green-900 rounded-lg">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            {masteryPercentage.toFixed(1)}%
          </div>
          <div className="text-sm text-green-700 dark:text-green-300">
            Taxa de domínio
          </div>
        </div>

        <div className="text-center p-4 bg-purple-50 dark:bg-purple-900 rounded-lg">
          <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">
            {totalTimeMinutes.toFixed(1)}
          </div>
          <div className="text-sm text-purple-700 dark:text-purple-300">
            Minutos estudados
          </div>
        </div>
      </div>

      {showDetails && Object.keys(totalPhonemes).length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Fonemas Recentes
          </h3>

          <div className="max-h-64 overflow-y-auto">
            {Object.entries(totalPhonemes)
              .sort((a, b) => b[1].lastReviewDate - a[1].lastReviewDate)
              .slice(0, maxItems)
              .map(([phonemeId, data]) => (
                <div
                  key={phonemeId}
                  className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"
                >
                  <div>
                    <div className="font-medium text-gray-900 dark:text-gray-100">
                      {phonemeId.replace('phoneme_', '')}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      Última revisão: {formatDate(data.lastReviewDate)}
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-700 dark:text-gray-200">
                      {data.recognitionAccuracy.toFixed(0)}%
                    </div>
                    <div
                      className="w-16 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden"
                    >
                      <div
                        className="h-full bg-blue-500 transition-all duration-300"
                        style={{ width: `${data.recognitionAccuracy}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {itemsToReview.length > 0 && (
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
            Itens para revisar ({itemsToReview.length})
          </h3>
          <div className="flex flex-wrap gap-2">
            {itemsToReview.slice(0, 5).map((item) => (
              <span
                key={item.phonemeId}
                onClick={() => onPhonemeSelect?.(item.phonemeId)}
                className="px-3 py-1 text-xs bg-orange-100 dark:bg-orange-900 text-orange-800 dark:text-orange-200 rounded-full cursor-pointer hover:bg-orange-200 dark:hover:bg-orange-800"
              >
                {item.phonemeId.replace('phoneme_', '')}
              </span>
            ))}
            {itemsToReview.length > 5 && (
              <span className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                +{itemsToReview.length - 5} mais
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
}