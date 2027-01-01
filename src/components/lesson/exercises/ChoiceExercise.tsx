import { useState } from 'react';
import type { LearningItem, RecognitionExercise } from '../../../types/lesson';
import { shuffle } from '../../../utils/shuffle';
import { AudioButton } from '../AudioButton';
import { FeedbackPanel } from '../FeedbackPanel';

interface ChoiceExerciseProps {
  exercise: RecognitionExercise;
  audioItem?: LearningItem | null;
  onSubmitResult: (correct: boolean, userAnswer: string) => void;
  onAdvance: () => void;
}

export function ChoiceExercise({
  exercise,
  audioItem,
  onSubmitResult,
  onAdvance,
}: ChoiceExerciseProps) {
  const [options] = useState(() => shuffle(exercise.options));
  const [answer, setAnswer] = useState<string | null>(null);

  if (answer !== null) {
    return (
      <FeedbackPanel
        exercise={exercise}
        isCorrect={answer === exercise.correctAnswer}
        userAnswer={answer}
        onRetry={() => setAnswer(null)}
        onAdvance={onAdvance}
      />
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-lg font-serif font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]" id={`exercise-${exercise.id}-prompt`}>
        {exercise.prompt}
      </p>

      {audioItem && (
        <>
          <AudioButton item={audioItem} />
          <button
            onClick={onAdvance}
            className="text-sm underline text-[var(--color-action)] hover:text-[var(--color-brand)] dark:text-[var(--color-brand-light)] dark:hover:text-[var(--color-brand)]"
          >
            Não consigo ouvir, pular
          </button>
        </>
      )}

      <div role="radiogroup" aria-labelledby={`exercise-${exercise.id}-prompt`}>
        {options.map((option) => (
          <button
            key={option}
            role="radio"
            aria-checked={answer === option}
            onClick={() => {
              setAnswer(option);
              onSubmitResult(option === exercise.correctAnswer, option);
            }}
            className="w-full rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-3 text-left text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] hover:border-[var(--color-brand)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)] transition-colors duration-150"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}