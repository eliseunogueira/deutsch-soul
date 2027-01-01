/**
 * ListeningRecognitionExercise Component
 * Multiple choice listening comprehension exercise
 */

import { useState } from 'react';
import type { ListeningExercise } from '../types/exercises';
import { useAudioPlayback } from '../hooks/useAudioPlayback';

interface ListeningRecognitionExerciseProps {
  exercise: ListeningExercise;
  onComplete: (answer: string, correct: boolean) => void;
  showExplanation?: boolean;
  onNext?: () => void;
}

export const ListeningRecognitionExercise: React.FC<ListeningRecognitionExerciseProps> = ({
  exercise,
  onComplete,
  showExplanation = true,
  onNext
}) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const { play, stop, isPlaying } = useAudioPlayback();

  const handlePlay = async () => {
    if (isPlaying) {
      stop();
    }
    await play(exercise.audioId);
  };

  const handleSelect = (index: number) => {
    if (!submitted) {
      setSelected(index);
    }
  };

  const handleCheck = () => {
    if (selected !== null && !submitted) {
      const isCorrect = exercise.options[selected] === exercise.correctAnswer;
      setSubmitted(true);
      setShowAnswer(true);
      onComplete(exercise.options[selected], isCorrect);
    }
  };

  const handleReset = () => {
    setSelected(null);
    setSubmitted(false);
    setShowAnswer(false);
    stop();
  };

  const isCorrect = showAnswer && selected !== null && exercise.options[selected] === exercise.correctAnswer;

  return (
    <div className="max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Reconheça a fala
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Ouça e selecione a alternativa correta
        </p>
      </div>

      {/* Audio Player Section */}
      <div className="text-center mb-6">
        <button
          onClick={handlePlay}
          disabled={isPlaying}
          className="w-20 h-20 mx-auto mb-2 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          aria-label={isPlaying ? 'Parar reprodução' : 'Reproduzir áudio'}
        >
          <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
            {isPlaying ? '❚❚' : '▶'}
          </span>
        </button>
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-300">Clique para ouvir</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">Áudio: {exercise.id}</p>
        </div>
      </div>

      {/* German Text Display (shown after listening) */}
      {showAnswer && (
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg text-center">
          <p className="text-lg font-medium text-gray-800 dark:text-gray-100">
            {exercise.germanText}
          </p>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">
            Em português: <span className="font-medium">{exercise.portugueseTranslation}</span>
          </p>
        </div>
      )}

      {/* Options Grid */}
      <div className="space-y-3 mb-6">
        {exercise.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelect(index)}
            disabled={submitted}
            className={`w-full p-4 rounded-lg text-left transition-all ${
              submitted
                ? option === exercise.correctAnswer
                  ? 'bg-green-100 dark:bg-green-900 border-2 border-green-500'
                  : selected === index
                  ? 'bg-red-100 dark:bg-red-900 border-2 border-red-500'
                  : selected === index
                  ? 'bg-red-100 dark:bg-red-900'
                  : 'bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700'
                : selected === index
                ? 'bg-blue-100 dark:bg-blue-900 border-2 border-blue-500'
                : 'bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700'
            } hover:opacity-80 disabled:opacity-100`}
            aria-pressed={selected === index}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-800 dark:text-gray-100">{option}</span>
              {submitted && option === exercise.correctAnswer && (
                <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
              )}
              {submitted && option === exercise.correctAnswer && !isCorrect && selected === index && (
                <span className="text-red-600 dark:text-red-400 font-bold">✗</span>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Feedback Section */}
      {showAnswer && (
        <div className={`p-4 rounded-lg mb-6 ${
          isCorrect
            ? 'bg-green-50 dark:bg-green-900'
            : 'bg-red-50 dark:bg-red-900'
        }`}>
          <div className="flex items-center">
            <span className="text-2xl mr-2">{isCorrect ? '✓' : '✗'}</span>
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              {isCorrect ? 'Correto!' : 'Incorreto!'}
            </h4>
          </div>
          {!isCorrect && selected !== null && (
            <p className="text-red-700 dark:text-red-300 mt-2">
              A resposta correta é: <span className="font-medium">{exercise.correctAnswer}</span>
            </p>
          )}
        </div>
      )}

      {/* Explanation Section */}
      {showExplanation && showAnswer && (
        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
          <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">Explicação</h4>
          <p className="text-sm text-blue-700 dark:text-blue-300">
            {exercise.portugueseTranslation}
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-6 flex justify-between">
        <button
          onClick={handleReset}
          className="px-4 py-2 text-sm rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          disabled={isPlaying || submitted}
        >
          Reiniciar
        </button>
        {submitted ? (
          onNext ? (
            <button
              onClick={onNext}
              className="px-6 py-2 rounded-full bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors"
            >
              Próximo
            </button>
          ) : (
            <button
              onClick={handleCheck}
              disabled={isPlaying}
              className="px-6 py-2 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Verificar novamente
            </button>
          )
        ) : (
          <button
            onClick={handleCheck}
            disabled={selected === null}
            className="px-6 py-2 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Verificar
          </button>
        )}
      </div>
    </div>
  );
};