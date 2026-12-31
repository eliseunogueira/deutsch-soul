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
    <div className='rounded-xl border border-purple-100 bg-purple-50 p-5'>
      <h3 className='text-sm font-semibold text-purple-800 mb-3'>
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