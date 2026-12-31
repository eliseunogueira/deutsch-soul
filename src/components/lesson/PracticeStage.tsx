// src/components/lesson/PracticeStage.tsx
import type { Lesson } from '../../types/lesson';
import { ExerciseRunner } from './ExerciseRunner';

interface Props {
  lesson: Lesson;
  exerciseIndex: number;
  onSubmit: (correct: boolean, userAnswer: string) => void;
  onAdvance: () => void;
}

export function PracticeStage({ lesson, exerciseIndex, onSubmit, onAdvance }: Props) {
  const exercise = lesson.exercises[exerciseIndex];

  return (
    <div className='rounded-xl border p-5'>
      <ExerciseRunner
        items={lesson.items}
        key={`practice-${exercise.id}`}
        item={exercise}
        stage='practice'
        onSubmitResult={onSubmit}
        onAdvance={onAdvance}
      />
    </div>
  );
}