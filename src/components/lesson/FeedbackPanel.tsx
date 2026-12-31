// src/components/lesson/FeedbackPanel.tsx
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
      <div className='rounded border border-green-200/60 bg-green-50 p-4 space-y-3'>
        <div className='flex items-center gap-2 text-green-800 font-semibold font-serif'>
          <span className='text-xl'>✓</span> Excelente! Resposta correta.
        </div>
        <button
          onClick={onAdvance}
          className='w-full rounded border border-green-600 bg-green-600 px-4 py-2 text-sm font-medium text-white hover:bg-green-700 transition-colors'>
          Continuar
        </button>
      </div>
    );
  }

  return (
    <div className='rounded border border-amber-200/60 bg-amber-50 p-4 space-y-3'>
      <div className='flex items-center gap-2 text-amber-800 font-semibold font-serif'>
        <span className='text-xl'>⚠</span> Atenção ao {skillLabel}.
      </div>
      <div className='text-sm space-y-1 text-amber-900'>
        <p>
          <strong>Sua resposta:</strong> {userAnswer || '(em branco)'}
        </p>
        <p>
          <strong>Resposta correta:</strong> {'correctOrder' in exercise
            ? exercise.correctOrder.join(' ')
            : 'targetText' in exercise
              ? exercise.targetText
              : 'expectedKeywords' in exercise
                ? exercise.expectedKeywords.join(', ')
                : exercise.correctAnswer}
        </p>
        <p className='text-xs mt-2 opacity-70'>
          Dica: Revise a regra de {skillLabel} deste item e tente novamente. Em
          alemão, pequenos detalhes como maiúsculas ou ordem das palavras fazem
          diferença.
        </p>
      </div>
      <div className='flex gap-2'>
        <button
          onClick={onRetry}
          className='flex-1 rounded border border-amber-300 bg-white px-4 py-2 text-sm font-medium text-amber-800 hover:bg-amber-100 transition-colors'>
          Tentar novamente
        </button>
        <button
          onClick={onAdvance}
          className='flex-1 rounded border border-amber-600 bg-amber-600 px-4 py-2 text-sm font-medium text-white hover:bg-amber-700 transition-colors'>
          Ver resposta e avançar
        </button>
      </div>
    </div>
  );
}