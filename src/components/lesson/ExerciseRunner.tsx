// src/components/lesson/ExerciseRunner.tsx
import type { Exercise, LearningItem, ReviewItem } from '../../types/lesson';
import { TranslationProduction } from './exercises/TranslationProduction';
import { ChoiceExercise } from './exercises/ChoiceExercise';
import { SentenceBuilding } from './exercises/SentenceBuilding';
import { SpeakingExercise } from './exercises/SpeakingExercise';

interface ExerciseRunnerProps {
  item: Exercise | ReviewItem;
  stage: 'practice' | 'recall';
  items: LearningItem[];
  onSubmitResult: (correct: boolean, userAnswer: string) => void;
  onAdvance: () => void;
}

export function ExerciseRunner({
  item,
  items,
  onSubmitResult,
  onAdvance,
}: ExerciseRunnerProps) {
  // Adapter para ReviewItem
  if ('expectedAnswer' in item) {
    const adaptedExercise = {
      id: item.id,
      type: 'recall' as const,
      prompt: item.prompt,
      correctAnswer: item.expectedAnswer,
      skillTested: 'recall' as const,
      relatedItemId: item.relatedItemId,
    };
    return (
      <TranslationProduction
        exercise={adaptedExercise}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />
    );
  }

  // Exercícios normais
  if (item.type === 'translation_production' || item.type === 'recall') {
    return (
      <TranslationProduction
        exercise={item}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />
    );
  }

  if (item.type === 'sentence_building') {
    return (
      <SentenceBuilding
        exercise={item}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />
    );
  }

  if (item.type === 'speaking_repeat' || item.type === 'speaking_answer') {
    return (
      <SpeakingExercise
        exercise={item}
        items={items}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />
    );
  }

  if (!('options' in item)) return null;

  return (
    <ChoiceExercise
      exercise={item}
      audioItem={items.find((i) => i.id === item.audioItemId)}
      onSubmitResult={onSubmitResult}
      onAdvance={onAdvance}
    />
  );
}
