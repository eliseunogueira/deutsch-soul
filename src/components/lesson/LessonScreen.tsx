// src/components/lesson/LessonScreen.tsx
import { useState } from 'react';
import type { Lesson } from '../../types/lesson';
import { audioPlayer } from '../../utils/audioPlayer';
import { useLessonProgress } from '../../features/learning/useLessonProgress';
import { ErrorBoundary } from '../ErrorBoundary';
import { PresentationStage } from './PresentationStage';
import { PracticeStage } from './PracticeStage';
import { RecallStage } from './RecallStage';
import { CompleteStage } from './CompleteStage';

type LessonStage = 'presentation' | 'practice' | 'recall' | 'complete';

interface LessonScreenProps {
  lesson: Lesson;
  onBack?: () => void;
}

export function LessonScreen({ lesson, onBack }: LessonScreenProps) {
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
          : 'targetText' in currentExercise
            ? currentExercise.targetText
            : 'expectedKeywords' in currentExercise
              ? currentExercise.expectedKeywords.join(', ')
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

  const errorFallback = (
    <div className="mx-auto max-w-[600px] space-y-6 p-6 text-center">
      <h1 className="text-2xl font-serif font-bold text-[var(--color-error)]">
        Oops! Algo deu errado
      </h1>
      <p className="text-base text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
        Ocorreu um erro inesperado. Por favor, recarregue a página.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="inline-flex items-center justify-center rounded-lg border-2 border-[var(--color-error)] bg-[var(--color-error)] px-6 py-3 text-sm font-medium text-white hover:bg-[var(--color-error-dark)] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-error-light)]"
      >
        Recarregar página
      </button>
    </div>
  );

  if (stage === 'complete') {
    return (
      <ErrorBoundary fallback={errorFallback}>
        <CompleteStage lesson={lesson} onRestart={() => window.location.reload()} onBack={onBack} />
      </ErrorBoundary>
    );
  }

  return (
    <section className="mx-auto max-w-[600px] space-y-6 p-4 sm:p-6">
      {/* Header premium */}
      <header className="border-b border-neutral-200/60 dark:border-neutral-800 pb-4 mb-6">
        <div className="text-xs uppercase tracking-wider text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)] mb-2">
          {lesson.lessonId} · Fase {lesson.phase}
        </div>
        <h1 className="text-2xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">
          {lesson.title}
        </h1>
        <div className="text-xs text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] mt-2">
          {stage === 'presentation' && `Item ${itemIndex + 1} de ${lesson.items.length}`}
          {stage === 'practice' && `Prática ${exerciseIndex + 1} de ${lesson.exercises.length}`}
          {stage === 'recall' && `Revisão ${reviewIndex + 1} de ${lesson.reviewItems.length}`}
        </div>
      </header>

      {stage === 'presentation' && currentItem ? (
        <ErrorBoundary fallback={errorFallback}>
          <PresentationStage
            lesson={lesson}
            itemIndex={itemIndex}
            onNext={goToNextItem}
            onBack={onBack}
          />
        </ErrorBoundary>
      ) : null}

      {stage === 'practice' && currentExercise ? (
        <ErrorBoundary fallback={errorFallback}>
          <PracticeStage
            lesson={lesson}
            exerciseIndex={exerciseIndex}
            onSubmit={handleExerciseSubmit}
            onAdvance={handleExerciseAdvance}
          />
        </ErrorBoundary>
      ) : null}

      {stage === 'recall' && currentReview ? (
        <ErrorBoundary fallback={errorFallback}>
          <RecallStage
            lesson={lesson}
            reviewIndex={reviewIndex}
            onSubmit={handleReviewSubmit}
            onAdvance={handleReviewAdvance}
          />
        </ErrorBoundary>
      ) : null}
    </section>
  );
}