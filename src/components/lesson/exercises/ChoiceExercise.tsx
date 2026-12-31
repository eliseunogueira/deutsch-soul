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
    <div className='space-y-3'>
      <p className='text-lg font-serif font-medium text-neutral-800' id={`exercise-${exercise.id}-prompt`}>{exercise.prompt}</p>
      {audioItem && (
        <>
          <AudioButton item={audioItem} />
          {/* Sem áudio não há como responder: pular não grava tentativa */}
          <button onClick={onAdvance} className='text-xs underline text-[var(--color-action)] hover:text-[var(--color-brand)]'>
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
            className='block w-full rounded border border-neutral-300 bg-white p-3 text-left text-neutral-800 hover:border-[var(--color-brand)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)]'
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
