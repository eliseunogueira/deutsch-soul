/**
 * ContextMatchingExercise Component
 * User matches German phrases to appropriate real-world situations
 */

import { useState } from 'react';
import type { ContextMatchingExercise as ContextExercise } from '../types/exercises';

interface ContextMatchingExerciseProps {
  exercise: ContextExercise;
  onComplete: (selectedIndex: number, correct: boolean) => void;
  showExplanation?: boolean;
  onNext?: () => void;
}

export const ContextMatchingExercise: React.FC<ContextMatchingExerciseProps> = ({
  exercise,
  onComplete,
  showExplanation = true,
  onNext
}) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const correctContextIdx = exercise.correctContextIndex;

  const handleSpeak = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(exercise.germanPhrase);
    utterance.lang = 'de-DE';
    utterance.rate = 0.9;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleSelect = (index: number) => {
    if (!submitted) {
      setSelected(index);
    }
  };

  const handleCheck = () => {
    if (selected !== null && !submitted) {
      const isCorrect = selected === correctContextIdx;
      setSubmitted(true);
      setShowAnswer(true);
      onComplete(selected, isCorrect);
    }
  };

  const handleReset = () => {
    setSelected(null);
    setSubmitted(false);
    setShowAnswer(false);
    stop();
  };

  const isCorrect = showAnswer && selected !== null && selected === correctContextIdx;

  return (
    <div className="max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Associe ao contexto
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Selecione o contexto adequado para a frase em alemão
        </p>
      </div>

      {/* German Phrase Display */}
      <div className="mb-6">
        <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mb-4">
          <p className="text-2xl font-medium text-gray-800 dark:text-gray-100 mb-2">
            {exercise.germanPhrase}
          </p>
          <button
            onClick={handleSpeak}
            disabled={speaking}
            className="w-12 h-12 mx-auto rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={speaking ? 'Parar' : 'Ouvir frase'}
          >
            <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
              {speaking ? '⏸' : '🔊'}
            </span>
          </button>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 text-center">
          Clique para ouvir a frase em alemão
        </p>
      </div>

      {/* Context Options */}
      <div className="space-y-3 mb-6">
        {exercise.contexts.map((context, index) => (
          <button
            key={context.id}
            onClick={() => handleSelect(index)}
            disabled={submitted}
            className={`w-full p-4 rounded-lg text-left transition-all ${
              submitted
                ? index === correctContextIdx
                  ? 'bg-green-100 dark:bg-green-900 border-2 border-green-500'
                  : index === selected && selected !== correctContextIdx
                    ? 'bg-red-100 dark:bg-red-900 border-2 border-red-500'
                    : 'bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700'
                : selected === index
                  ? 'bg-blue-100 dark:bg-blue-900 border-2 border-blue-500'
                  : 'bg-gray-50 dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700'
            } hover:opacity-80 disabled:opacity-100`}
            aria-pressed={selected === index}
          >
            <div className="flex items-center justify-between">
              <span className="font-medium text-gray-800 dark:text-gray-100">{context.text}</span>
              {submitted && index === correctContextIdx && (
                <span className="text-green-600 dark:text-green-400 font-bold">✓</span>
              )}
              {submitted && index === selected && selected !== correctContextIdx && (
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
              O contexto correto é: <span className="font-medium">{exercise.contexts[correctContextIdx].text}</span>
            </p>
          )}
        </div>
      )}

      {/* Explanation Section */}
      {showExplanation && showAnswer && (
        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
          <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">Explicação</h4>
          <p className="text-sm text-blue-700 dark:text-blue-300">
            "{exercise.germanPhrase}" é usado para descrever situações cotidianas em alemão.
            Este tipo de frase é útil para comunicação prática no dia a dia.
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-6 flex justify-between">
        <button
          onClick={handleReset}
          className="px-4 py-2 text-sm rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          disabled={speaking || submitted}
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
              disabled={speaking}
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