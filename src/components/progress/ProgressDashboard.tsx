// src/components/progress/ProgressDashboard.tsx
import { useMemo, useCallback } from 'react';
import { useLessonProgress } from '../../features/learning/useLessonProgress';
import { calculateItemMastery } from '../../features/learning/masteryCalculator';

interface ProgressDashboardProps {
  /** Callback para iniciar a revisão de um item específico */
  onStartReview?: (relatedItemId: string) => void;
}

export function ProgressDashboard({ onStartReview }: ProgressDashboardProps) {
  // Seletores do Zustand para evitar re-renders desnecessários
  const attempts = useLessonProgress((state) => state.attempts);
  const completedLessons = useLessonProgress((state) => state.completedLessons);
  const getLessonStats = useLessonProgress((state) => state.getLessonStats);

  const masteryData = useMemo(() => calculateItemMastery(attempts), [attempts]);
  const itemsNeedingReview = useMemo(
    () => masteryData.filter((m) => m.needsReview),
    [masteryData],
  );

  const overallStats = useMemo(() => {
    if (attempts.length === 0) return { total: 0, correct: 0, accuracy: 0 };
    const correct = attempts.filter((a) => a.correct).length;
    return {
      total: attempts.length,
      correct,
      accuracy: Math.round((correct / attempts.length) * 100),
    };
  }, [attempts]);

  const handleReviewClick = useCallback(
    (relatedItemId: string) => {
      if (onStartReview) {
        onStartReview(relatedItemId);
      } else {
        // Fallback para desenvolvimento: log claro da intenção
        console.log(
          `[ReviewQueue] Iniciando revisão focada no item: ${relatedItemId}`,
        );
      }
    },
    [onStartReview],
  );

  if (attempts.length === 0 && completedLessons.length === 0) {
    return (
      <section className="mx-auto max-w-[600px] p-6 text-center space-y-6">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-brand-light)] dark:bg-[var(--color-brand-light)] mb-4">
          <span className="text-2xl">📚</span>
        </div>
        <h2 className="text-2xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">
          Seu Progresso
        </h2>
        <p className="text-base text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
          Você ainda não completou nenhuma lição ou exercício.
        </p>
        <p className="text-sm text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)] opacity-80">
          Comece a Lição 01 para ver suas estatísticas aqui!
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[600px] space-y-8 p-4 sm:p-6">
      <header>
        <h2 className="text-2xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-2">
          Seu Progresso
        </h2>
        <p className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
          Acompanhe seu domínio e revise os pontos que precisam de atenção.
        </p>
      </header>

      {/* Resumo Geral - Cards Premium */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-xl border-2 border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 text-center shadow-sm hover:shadow-md transition-shadow duration-200">
          <p className="text-3xl font-bold text-[var(--color-brand)] mb-1">
            {completedLessons.length}
          </p>
          <p className="text-xs uppercase tracking-wider text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)]">
            Lições Concluídas
          </p>
        </div>
        <div className="rounded-xl border-2 border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 text-center shadow-sm hover:shadow-md transition-shadow duration-200">
          <p className="text-3xl font-bold text-[var(--color-success)] dark:text-[var(--color-success-dark)] mb-1">
            {overallStats.accuracy}%
          </p>
          <p className="text-xs uppercase tracking-wider text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)]">
            Acurácia Geral
          </p>
        </div>
        <div className="rounded-xl border-2 border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 text-center shadow-sm hover:shadow-md transition-shadow duration-200">
          <p className="text-3xl font-bold text-[var(--color-warning)] dark:text-[var(--color-warning-dark)] mb-1">
            {itemsNeedingReview.length}
          </p>
          <p className="text-xs uppercase tracking-wider text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)]">
            Itens para Revisar
          </p>
        </div>
      </div>

      {/* Fila de Revisão (Ação Prioritária) */}
      {itemsNeedingReview.length > 0 && (
        <div className="rounded-xl border-2 border-amber-200/60 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 p-5">
          <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-400 mb-4 font-serif flex items-center gap-2">
            <span>🔍</span>
            <span>Itens que precisam de revisão</span>
          </h3>
          <ul className="space-y-3">
            {itemsNeedingReview.map((item) => (
              <li
                key={item.relatedItemId}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm p-3 bg-white/60 dark:bg-neutral-900/40 rounded-lg border border-amber-100 dark:border-amber-800"
              >
                <div>
                  <span className="font-mono font-medium text-amber-900 dark:text-amber-300">
                    {item.relatedItemId}
                  </span>
                  <p className="text-xs text-amber-700 dark:text-amber-500 mt-1">
                    Mastery: {item.masteryScore}% · {item.sessionsCount} sessões
                  </p>
                </div>
                <button
                  onClick={() => handleReviewClick(item.relatedItemId)}
                  className="self-start sm:self-center rounded-lg border-2 border-amber-600 dark:border-amber-500 bg-amber-600 dark:bg-amber-600 px-4 py-2 text-xs font-medium text-white hover:bg-amber-700 dark:hover:bg-amber-700 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-amber-700"
                >
                  Revisar agora
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Desempenho por Lição */}
      {completedLessons.length > 0 && (
        <div className="rounded-xl border-2 border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5">
          <h3 className="text-lg font-semibold mb-4 font-serif text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">
            Desempenho por Lição
          </h3>
          <div className="space-y-3">
            {completedLessons.map((lessonId) => {
              const stats = getLessonStats(lessonId);
              return (
                <div
                  key={lessonId}
                  className="flex items-center justify-between rounded-lg border-2 border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-3 shadow-sm"
                >
                  <span className="font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">{lessonId}</span>
                  <div className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
                    {stats.correct} acertos em {stats.total} tentativas (
                    {stats.accuracy}%)
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}