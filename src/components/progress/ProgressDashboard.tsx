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
      <section className='mx-auto max-w-[600px] p-4 text-center space-y-4'>
        <h2 className='text-2xl font-serif font-bold text-neutral-900'>Seu Progresso</h2>
        <p className='text-base text-[var(--color-text-sub)]'>
          Você ainda não completou nenhuma lição ou exercício.
        </p>
        <p className='text-sm text-[var(--color-text-sub)] opacity-80'>
          Comece a Lição 01 para ver suas estatísticas aqui!
        </p>
      </section>
    );
  }

  return (
    <section className='mx-auto max-w-[600px] space-y-6 p-4'>
      <header>
        <h2 className='text-2xl font-serif font-bold text-neutral-900 mb-1'>Seu Progresso</h2>
        <p className='text-sm text-[var(--color-text-sub)]'>
          Acompanhe seu domínio e revise os pontos que precisam de atenção.
        </p>
      </header>

      {/* Resumo Geral */}
      <div className='grid grid-cols-3 gap-4'>
        <div className='rounded border border-neutral-200/60 bg-white p-4 text-center'>
          <p className='text-2xl font-bold text-[var(--color-brand)]'>
            {completedLessons.length}
          </p>
          <p className='text-xs uppercase tracking-wider text-[var(--color-text-sub)]'>
            Lições Concluídas
          </p>
        </div>
        <div className='rounded border border-neutral-200/60 bg-white p-4 text-center'>
          <p className='text-2xl font-bold text-emerald-700'>
            {overallStats.accuracy}%
          </p>
          <p className='text-xs uppercase tracking-wider text-[var(--color-text-sub)]'>
            Acurácia Geral
          </p>
        </div>
        <div className='rounded border border-neutral-200/60 bg-white p-4 text-center'>
          <p className='text-2xl font-bold text-amber-600'>
            {itemsNeedingReview.length}
          </p>
          <p className='text-xs uppercase tracking-wider text-[var(--color-text-sub)]'>
            Itens para Revisar
          </p>
        </div>
      </div>

      {/* Fila de Revisão (Ação Prioritária) */}
      {itemsNeedingReview.length > 0 && (
        <div className='rounded border border-amber-200/60 bg-amber-50 p-5'>
          <h3 className='text-lg font-semibold text-amber-800 mb-3 font-serif'>
            🔍 Itens que precisam de revisão
          </h3>
          <ul className='space-y-3'>
            {itemsNeedingReview.map((item) => (
              <li
                key={item.relatedItemId}
                className='flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm border-b border-amber-100 pb-2 last:border-0 last:pb-0'>
                <div>
                  <span className='font-mono font-medium text-amber-900'>
                    {item.relatedItemId}
                  </span>
                  <p className='text-xs text-amber-700 mt-0.5'>
                    Mastery: {item.masteryScore}% · {item.sessionsCount} sessões
                  </p>
                </div>
                <button
                  onClick={() => handleReviewClick(item.relatedItemId)}
                  className='self-start sm:self-center rounded border border-amber-600 bg-amber-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-700 transition-colors'>
                  Revisar agora
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Desempenho por Lição */}
      {completedLessons.length > 0 && (
        <div className='rounded border border-neutral-200/60 bg-white p-5'>
          <h3 className='text-lg font-semibold mb-3 font-serif text-neutral-900'>Desempenho por Lição</h3>
          <div className='space-y-3'>
            {completedLessons.map((lessonId) => {
              const stats = getLessonStats(lessonId);
              return (
                <div
                  key={lessonId}
                  className='flex items-center justify-between border-b border-neutral-200/60 pb-2 last:border-0 last:pb-0'>
                  <span className='font-medium text-neutral-800'>{lessonId}</span>
                  <div className='text-sm text-[var(--color-text-sub)]'>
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