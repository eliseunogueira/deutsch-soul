/**
 * ExerciseRunner Component
 * Generic exercise runner that manages exercise state and flow
 */

import { useState, useEffect } from 'react';
import { usePronunciationProgress } from '../hooks/usePronunciationProgress';

export interface ExerciseConfig {
  id: string;
  type: 'listening' | 'production' | 'minimal-pair' | 'review';
  title: string;
  description: string;
}

export interface ExerciseItem {
  id: string;
  content: string;
  options?: string[];
  correctAnswer?: string | number;
}

interface ExerciseRunnerProps {
  config: ExerciseConfig;
  items: ExerciseItem[];
  onComplete?: (score: number, total: number) => void;
  showResults?: boolean;
}

export const ExerciseRunner: React.FC<ExerciseRunnerProps> = ({
  config,
  items,
  onComplete,
  showResults = true
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | string)[]>([]);
  const [completed, setCompleted] = useState(false);
  const [selected, setSelected] = useState<number | string | null>(null);

  const progress = usePronunciationProgress();

  const currentItem = items[currentIndex];
  const isLastItem = currentIndex === items.length - 1;

  const handleAnswer = (answer: number | string) => {
    setSelected(answer);
    setAnswers(prev => [...prev, answer]);
  };

  const handleNext = () => {
    if (currentIndex < items.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelected(null);
    } else {
      const correct = answers.filter((answer, idx) => answer === currentItem.correctAnswer).length;
      setCompleted(true);

      // Update progress
      const grade = Math.round((correct / items.length) * 5) as 0 | 3 | 4 | 5;
      progress.recordPhonemeReview(
        config.id,
        grade,
        items.length * 30 // 30 seconds per item estimate
      );

      onComplete?.(correct, items.length);
    }
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswers([]);
    setCompleted(false);
    setSelected(null);
  };

  if (completed && showResults) {
    const correct = answers.filter((answer, idx) => answer === items[idx].correctAnswer).length;

    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <div className="text-center">
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            Resultado
          </h3>
          <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
            {correct}/{items.length}
          </div>
          <div className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            {(correct / items.length * 100).toFixed(0)}% de acerto
          </div>
          <button
            onClick={handleRestart}
            className="px-6 py-3 bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 transition-colors"
          >
            Refazer
          </button>
        </div>
      </div>
    );
  }

  const item = currentItem;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
          {config.title}
        </h2>
        <p className="text-gray-600 dark:text-gray-300">{config.description}</p>
      </div>

      <div className="mb-6">
        <div className="text-sm text-gray-500 dark:text-gray-400">
          Questão {currentIndex + 1} de {items.length}
        </div>
      </div>

      <div className="mb-6">
        <div className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-4">
          {item.content}
        </div>

        {item.options ? (
          <div className="grid gap-3">
            {item.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => !completed && setSelected(idx)}
                disabled={completed}
                className={`w-full p-3 rounded-lg border transition-all ${
                  completed
                    ? idx === item.correctAnswer
                      ? 'bg-green-100 dark:bg-green-900 border-green-300 dark:border-green-700'
                      : selected === idx
                        ? 'bg-red-100 dark:bg-red-900 border-red-300 dark:border-red-700'
                        : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                    : selected === idx
                      ? 'bg-blue-100 dark:bg-blue-900 border-blue-300 dark:border-blue-700'
                      : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:border-blue-300 dark:hover:border-blue-700'
                }`}
              >
                <span className="font-medium text-gray-900 dark:text-gray-100">{option}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => !completed && handleAnswer(idx)}
                disabled={completed}
                className={`w-full py-3 rounded-lg border transition-all ${
                  completed
                    ? 'bg-gray-100 dark:bg-gray-700'
                    : 'bg-white dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-900'
                }`}
              >
                <span className="text-gray-700 dark:text-gray-200">Opção {idx + 1}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-between">
        <button
          onClick={handleRestart}
          className="px-4 py-2 text-sm rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          Reiniciar
        </button>

        {!completed ? (
          <button
            onClick={handleNext}
            disabled={selected === null}
            className="px-6 py-2 rounded-full bg-blue-500 text-white font-semibold hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isLastItem ? 'Finalizar' : 'Próximo'}
          </button>
        ) : (
          <button
            onClick={handleRestart}
            className="px-6 py-2 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors"
          >
            Novo Treino
          </button>
        )}
      </div>
    </div>
  );
};