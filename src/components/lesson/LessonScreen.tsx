// src/components/lesson/LessonScreen.tsx
import { useState } from 'react';
import type { Lesson } from '../../types/lesson';
import { audioPlayer } from '../../utils/audioPlayer';
import { useLessonProgress } from '../../features/learning/useLessonProgress';
import { ItemCard } from './ItemCard';
import { ExerciseRunner } from './ExerciseRunner';

type LessonStage = 'presentation' | 'practice' | 'recall' | 'complete';

interface LessonScreenProps {
  lesson: Lesson;
}

export function LessonScreen({ lesson }: LessonScreenProps) {
  const [stage, setStage] = useState<LessonStage>('presentation');
  const [itemIndex, setItemIndex] = useState(0);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [reviewIndex, setReviewIndex] = useState(0);

  const recordAttempt = useLessonProgress((state) => state.recordAttempt);
  const markComplete = useLessonProgress((state) => state.markLessonComplete);

  const currentItem = lesson.items[itemIndex];
  const currentExercise = lesson.exercises[exerciseIndex];
  const currentReview = lesson.reviewItems[reviewIndex];

  function goToNextItem() {
    audioPlayer.stop();
    if (itemIndex < lesson.items.length - 1) {
      setItemIndex((prev) => prev + 1);
    } else {
      setStage('practice');
    }
  }

  // Chamado pelo ExerciseRunner no momento do "Verificar resposta"
  function handleExerciseSubmit(correct: boolean, userAnswer: string) {
    recordAttempt({
      lessonId: lesson.lessonId,
      relatedItemId: currentExercise.relatedItemId,
      exerciseId: currentExercise.id,
      stage: 'practice',
      correct,
      timestamp: Date.now(),
      userAnswer,
      correctAnswer:
        'correctOrder' in currentExercise
          ? currentExercise.correctOrder.join(' ')
          : currentExercise.correctAnswer,
    });
  }

  function handleExerciseAdvance() {
    if (exerciseIndex < lesson.exercises.length - 1) {
      setExerciseIndex((prev) => prev + 1);
    } else {
      setStage('recall');
    }
  }

  // Chamado pelo ExerciseRunner (via adapter) no recall
  function handleReviewSubmit(correct: boolean, userAnswer: string) {
    recordAttempt({
      lessonId: lesson.lessonId,
      relatedItemId: currentReview.relatedItemId,
      exerciseId: currentReview.id,
      stage: 'recall',
      correct,
      timestamp: Date.now(),
      userAnswer,
      correctAnswer: currentReview.expectedAnswer,
    });
  }

  function handleReviewAdvance() {
    if (reviewIndex < lesson.reviewItems.length - 1) {
      setReviewIndex((prev) => prev + 1);
    } else {
      markComplete(lesson.lessonId);
      setStage('complete');
    }
  }

  if (stage === 'complete') {
    return (
      <section className='mx-auto max-w-2xl space-y-6 p-4 text-center'>
        <h1 className='text-2xl font-bold text-green-700'>
          Lição Concluída! 🎉
        </h1>
        <p className='text-base opacity-80'>
          Você completou "{lesson.title}". Suas tentativas foram salvas e as
          revisões aparecerão nos próximos dias.
        </p>
        <button
          onClick={() => window.location.reload()}
          className='rounded-md bg-soul-red px-6 py-3 text-sm font-medium text-white hover:bg-soul-red-dark'>
          Voltar ao início
        </button>
      </section>
    );
  }

  return (
    <section className='mx-auto max-w-2xl space-y-5 p-4'>
      <header className='space-y-1 border-b pb-3'>
        <div className='flex justify-between text-xs uppercase opacity-70'>
          <span>
            {lesson.lessonId} · Fase {lesson.phase}
          </span>
          <span>
            {stage === 'presentation' &&
              `Item ${itemIndex + 1} de ${lesson.items.length}`}
            {stage === 'practice' &&
              `Prática ${exerciseIndex + 1} de ${lesson.exercises.length}`}
            {stage === 'recall' &&
              `Revisão ${reviewIndex + 1} de ${lesson.reviewItems.length}`}
          </span>
        </div>
        <h1 className='text-xl font-bold'>{lesson.title}</h1>
      </header>

      {stage === 'presentation' && currentItem && (
        <div className='space-y-5'>
          <ItemCard key={currentItem.id} item={currentItem} />
          <footer className='flex justify-end'>
            <button
              onClick={goToNextItem}
              className='rounded-md bg-soul-red px-6 py-3 text-sm font-medium text-white hover:bg-soul-red-dark transition-colors'>
              {itemIndex === lesson.items.length - 1
                ? 'Ir para a prática guiada'
                : 'Próximo item'}
            </button>
          </footer>
        </div>
      )}

      {stage === 'practice' && currentExercise && (
        <div className='rounded-xl border p-5'>
          <ExerciseRunner
            items={lesson.items}
            key={`practice-${currentExercise.id}`}
            item={currentExercise}
            stage='practice'
            onSubmitResult={handleExerciseSubmit}
            onAdvance={handleExerciseAdvance}
          />
        </div>
      )}

      {stage === 'recall' && currentReview && (
        <div className='rounded-xl border border-purple-100 bg-purple-50 p-5'>
          <h3 className='text-sm font-semibold text-purple-800 mb-3'>
            Revisão Independente (Sem dicas)
          </h3>
          <ExerciseRunner
            items={lesson.items}
            key={`recall-${currentReview.id}`}
            item={currentReview}
            stage='recall'
            onSubmitResult={handleReviewSubmit}
            onAdvance={handleReviewAdvance}
          />
        </div>
      )}
    </section>
  );
}
