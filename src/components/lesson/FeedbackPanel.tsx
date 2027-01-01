import type { Exercise } from '../../types/lesson';

interface FeedbackPanelProps {
  exercise: Exercise;
  isCorrect: boolean;
  userAnswer: string;
  onRetry: () => void;
  onAdvance: () => void;
}

export function FeedbackPanel({
  exercise,
  isCorrect,
  userAnswer,
  onRetry,
  onAdvance,
}: FeedbackPanelProps) {
  const skillLabel =
    {
      vocabulary: 'vocabulário',
      grammar: 'gramática',
      pronunciation: 'pronúncia',
      production: 'produção escrita',
      listening: 'compreensão auditiva',
      usage: 'uso e contexto',
      recall: 'memória ativa',
    }[exercise.skillTested] || 'conteúdo';

  if (isCorrect) {
    return (
      <div
        className="rounded-xl border border-green-200/60 bg-green-50 dark:bg-green-900/20 dark:border-green-800 p-5 space-y-4"
        role="status"
        aria-live="polite"
      >
        <div className="flex items-center gap-3 text-green-800 dark:text-green-400 font-semibold font-serif">
          <span className="text-2xl">✓</span>
          <span>Excelente! Resposta correta.</span>
        </div>
        <button
          onClick={onAdvance}
          className="w-full rounded-lg bg-[var(--color-success)] px-4 py-2.5 text-sm font-medium text-white hover:bg-[var(--color-success-dark)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-green-600"
        >
          Continuar
        </button>
      </div>
    );
  }

  const correctAnswer = 'correctOrder' in exercise
    ? exercise.correctOrder.join(' ')
    : 'targetText' in exercise
      ? exercise.targetText
      : 'expectedKeywords' in exercise
        ? exercise.expectedKeywords.join(', ')
        : exercise.correctAnswer;

  return (
    <div
      className="rounded-xl border border-amber-200/60 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800 p-5 space-y-4"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-start gap-3 text-amber-800 dark:text-amber-400 font-semibold font-serif">
        <span className="text-2xl">⚠</span>
        <span>Atenção ao {skillLabel}.</span>
      </div>
      <div className="text-sm space-y-2 text-amber-900 dark:text-amber-300">
        <p>
          <strong className="text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">Sua resposta:</strong> {userAnswer || '(em branco)'}
        </p>
        <p>
          <strong className="text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">Resposta correta:</strong> {correctAnswer}
        </p>
        <p className="text-xs opacity-70">
          Dica: Revise a regra de {skillLabel} deste item e tente novamente. Em
          alemão, pequenos detalhes como maiúsculas ou ordem das palavras fazem
          diferença.
        </p>
      </div>
      <div className="flex gap-2">
        <button
          onClick={onRetry}
          className="flex-1 rounded-lg border border-amber-300 bg-white dark:bg-neutral-900 px-4 py-2.5 text-sm font-medium text-amber-800 dark:text-amber-200 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-600"
        >
          Tentar novamente
        </button>
        <button
          onClick={onAdvance}
          className="flex-1 rounded-lg border border-amber-600 bg-amber-600 dark:bg-amber-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-amber-700 dark:hover:bg-amber-700 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-700"
        >
          Ver resposta e avançar
        </button>
      </div>
    </div>
  );
}