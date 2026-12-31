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
        onAdvance={onAdvance} // Apenas navega, NÃO altera o resultado já registrado
      />
    );
  }

  return (
    <div className='space-y-4'>
      <p className='text-lg font-medium' id={`exercise-${exercise.id}-prompt`}>{exercise.prompt}</p>
      <input
        type='text'
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && input.trim() && checkAnswer()}
        placeholder='Digite em alemão...'
        aria-labelledby={`exercise-${exercise.id}-prompt`}
        aria-describedby={submitted ? `${exercise.id}-result` : undefined}
        className='w-full rounded-md border px-4 py-3 text-base focus:border-soul-red focus:outline-none focus:ring-1 focus:ring-soul-red'
        autoFocus
      />
      <button
        onClick={checkAnswer}
        disabled={!input.trim()}
        className='w-full rounded-md bg-soul-red px-4 py-3 text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-soul-red-dark transition-colors'>
        Verificar resposta
      </button>
    </div>
  );
}
