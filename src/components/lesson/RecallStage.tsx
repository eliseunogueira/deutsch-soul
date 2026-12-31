// src/components/lesson/RecallStage.tsx
import type { Lesson } from '../../types/lesson';
import { ExerciseRunner } from './ExerciseRunner';

interface Props {
  lesson: Lesson;
  reviewIndex: number;
  onSubmit: (correct: boolean, userAnswer: string) => void;
  onAdvance: () => void;
}

export function RecallStage({ lesson, reviewIndex, onSubmit, onAdvance }: Props) {
  const review = lesson.reviewItems[reviewIndex];

  return (
    <div className='rounded border border-neutral-200/60 bg-white p-5'>
      <h3 className='text-sm font-semibold text-[var(--color-brand)] mb-3 font-serif'>
        Revisão Independente (Sem dicas)
      </h3>
      <ExerciseRunner
        items={lesson.items}
        key={`recall-${review.id}`}
        item={review}
        stage='recall'
        onSubmitResult={onSubmit}
        onAdvance={onAdvance}
      />
    </div>
  );
}