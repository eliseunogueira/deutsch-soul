// src/components/lesson/exercises/TranslationProduction.tsx
import { useState } from 'react';
import type { ProductionExercise } from '../../../types/lesson';
import { FeedbackPanel } from '../FeedbackPanel';

interface TranslationProductionProps {
  exercise: ProductionExercise;
  onSubmitResult: (correct: boolean, userAnswer: string) => void;
  onAdvance: () => void;
}

export function TranslationProduction({
  exercise,
  onSubmitResult,
  onAdvance,
}: TranslationProductionProps) {
  const [input, setInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lastResult, setLastResult] = useState<boolean | null>(null);

  const normalize = (str: string) =>
    str
      .trim()
      .toLowerCase()
      .replace(/[.,!?;:]+$/, '');

  const checkAnswer = () => {
    const normalizedInput = normalize(input);
    const normalizedCorrect = normalize(exercise.correctAnswer);

    const isAcceptable = exercise.acceptableAnswers?.some(
      (ans) => normalize(ans) === normalizedInput,
    );

    const isCorrect = normalizedInput === normalizedCorrect || !!isAcceptable;

    // 1. Avalia uma única vez
    setSubmitted(true);
    setLastResult(isCorrect);

    // 2. Registra telemetria no exato momento da submissão
    onSubmitResult(isCorrect, input);
  };

  const handleRetry = () => {
    setSubmitted(false);
    setLastResult(null);
    setInput('');
  };

  if (submitted && lastResult !== null) {
    return (
      <FeedbackPanel
        exercise={exercise}
        isCorrect={lastResult}
        userAnswer={input}
        onRetry={handleRetry}
        onAdvance={onAdvance}
      />
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-lg font-serif font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]" id={`exercise-${exercise.id}-prompt`}>
        {exercise.prompt}
      </p>

      <div className="relative">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && input.trim() && checkAnswer()}
          placeholder="Digite em alemão..."
          aria-labelledby={`exercise-${exercise.id}-prompt`}
          aria-describedby={submitted ? `${exercise.id}-result` : undefined}
          className="w-full rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-3 text-base text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] dark:placeholder:text-[var(--color-text-disabled)] focus:border-[var(--color-brand)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)] transition-colors duration-150"
          autoFocus
        />
        <div className="absolute inset-y-0 right-0 flex items-center pr-3">
          <span className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">DE</span>
        </div>
      </div>

      <button
        onClick={checkAnswer}
        disabled={!input.trim()}
        className="w-full rounded-lg bg-[var(--color-brand)] px-4 py-3 text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--color-brand-dark)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand)]"
      >
        Verificar resposta
      </button>
    </div>
  );
}