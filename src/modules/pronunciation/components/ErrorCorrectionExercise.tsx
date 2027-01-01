/**
 * ErrorCorrectionExercise Component
 * User identifies and corrects errors in German sentences
 * Highlights incorrect words and provides correction options
 */

import { useState } from 'react';
import type { ErrorCorrectionExercise as ErrorExercise, ErrorType } from '../types/exercises';

interface ErrorCorrectionExerciseProps {
  exercise: ErrorExercise;
  onComplete: (selections: Map<number, string>, correct: boolean) => void;
  showExplanation?: boolean;
  onNext?: () => void;
}

// Helper function to find the word at a given position in a sentence
function getWordAtPosition(sentence: string, position: number): { word: string; start: number; end: number } {
  // Move position back to find start of word (first non-space or beginning)
  let start = position;
  while (start > 0 && sentence[start - 1] !== ' ') {
    start--;
  }

  // Find end of word (next space or end of string)
  let end = start;
  while (end < sentence.length && sentence[end] !== ' ') {
    end++;
  }

  return {
    word: sentence.slice(start, end),
    start,
    end
  };
}

// Helper function to split sentence into parts, highlighting errors
function getSentenceWithHighlights(
  sentence: string,
  errors: Array<{ position: number; type: ErrorType; correction: string }>
): { text: string; parts: Array<{ text: string; isError: boolean; errorIndex: number | null; errorWord: string }> } {
  // Sort errors by start position (descending) to split from end to avoid position shifts
  const sortedErrors = [...errors]
    .map((error, index) => ({
      ...error,
      originalIndex: index,
      wordInfo: getWordAtPosition(sentence, error.position)
    }))
    .sort((a, b) => b.wordInfo.start - a.wordInfo.start);

  let parts: Array<{ text: string; isError: boolean; errorIndex: number | null; errorWord: string }> = [];
  let currentPosition = sentence.length;

  for (const error of sortedErrors) {
    const { wordInfo, originalIndex } = error;

    // Add text after this error word
    if (currentPosition > wordInfo.end) {
      parts.unshift({
        text: sentence.slice(wordInfo.end, currentPosition),
        isError: false,
        errorIndex: null,
        errorWord: ''
      });
    }

    // Add the error word
    parts.unshift({
      text: wordInfo.word,
      isError: true,
      errorIndex: originalIndex,
      errorWord: wordInfo.word
    });

    currentPosition = wordInfo.start;
  }

  // Add any remaining text at the beginning
  if (currentPosition > 0) {
    parts.unshift({
      text: sentence.slice(0, currentPosition),
      isError: false,
      errorIndex: null,
      errorWord: ''
    });
  }

  return {
    text: sentence,
    parts
  };
}

export const ErrorCorrectionExercise: React.FC<ErrorCorrectionExerciseProps> = ({
  exercise,
  onComplete,
  showExplanation = true,
  onNext
}) => {
  const [selections, setSelections] = useState<Map<number, string>>(new Map());
  const [submitted, setSubmitted] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const { parts } = getSentenceWithHighlights(exercise.sentence, exercise.errors);

  // Generate correction options for each error
  const getCorrectionOptions = (errorIndex: number): string[] => {
    const error = exercise.errors[errorIndex];
    // Default options: correct answer + some plausible distractors
    const options = [error.correction];
    if (error.type === 'grammar') {
      options.push('nicht', 'sein', 'haben');
    } else if (error.type === 'vocabulary') {
      options.push('sehr', 'immer', 'manchmal');
    } else if (error.type === 'pronunciation') {
      options.push('das', 'der', 'die');
    }
    // Add word from sentence for variety
    const words = exercise.sentence.split(' ');
    if (words.length > 0) {
      const randomWord = words[Math.floor(Math.random() * words.length)];
      if (!options.includes(randomWord)) {
        options.push(randomWord);
      }
    }
    // Ensure we have at least 4 options
    while (options.length < 4) {
      const filler = ['auch', 'eben', 'ganz', 'schon'][options.length % 4];
      if (!options.includes(filler)) options.push(filler);
    }
    return options.slice(0, 4);
  };

  const handleSpeak = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(exercise.sentence);
    utterance.lang = 'de-DE';
    utterance.rate = 0.9;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const handleSelect = (errorIndex: number, option: string) => {
    if (!submitted) {
      setSelections(prev => {
        const newSelections = new Map(prev);
        newSelections.set(errorIndex, option);
        return newSelections;
      });
    }
  };

  const handleCheck = () => {
    if (!submitted) {
      setSubmitted(true);
      setShowAnswer(true);

      let correctCount = 0;
      exercise.errors.forEach((error, index) => {
        if (selections.get(index) === error.correction) {
          correctCount++;
        }
      });

      const allCorrect = correctCount === exercise.errors.length;
      onComplete(selections, allCorrect);
    }
  };

  const handleReset = () => {
    setSelections(new Map());
    setSubmitted(false);
    setShowAnswer(false);
    window.speechSynthesis.cancel();
    setSpeaking(false);
  };

  const isCorrect = showAnswer && selections.size === exercise.errors.length &&
    exercise.errors.every((error, index) => selections.get(index) === error.correction);

  // Count how many are correct
  const correctCount = exercise.errors.filter(
    (error, index) => selections.get(index) === error.correction
  ).length;
  const totalErrors = exercise.errors.length;

  return (
    <div className="max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Corrija os erros
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Identifique e corrija as palavras erradas na frase
        </p>
      </div>

      {/* German Sentence Display */}
      <div className="mb-6">
        <div className="text-center p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mb-4">
          <p className="text-lg font-medium text-gray-800 dark:text-gray-100 mb-3">
            {parts.map((part, index) => (
              <span key={index}>
                {part.isError ? (
                  <span className="bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 font-medium px-1 rounded">
                    {part.text || '🔲'}
                  </span>
                ) : (
                  <span className="text-gray-800 dark:text-gray-100">{part.text}</span>
                )}
              </span>
            ))}
          </p>

          {/* Speech Button */}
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

      {/* Error Correction Options */}
      <div className="space-y-4 mb-6">
        {exercise.errors.map((error, errorIndex) => (
          <div key={errorIndex} className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
            <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
              <span className="font-medium">Erro {errorIndex + 1}:</span> {error.type === 'grammar' ? 'Gramatical' : error.type === 'vocabulary' ? 'Vocabulário' : 'Pronúncia'}
            </p>

            <div className="space-y-2">
              {(getCorrectionOptions(errorIndex)).map((option, optIndex) => (
                <button
                  key={`${errorIndex}-${optIndex}`}
                  onClick={() => handleSelect(errorIndex, option)}
                  disabled={submitted}
                  className={`w-full p-3 rounded-lg border transition-all ${
                    submitted
                      ? option === error.correction
                        ? 'bg-green-100 dark:bg-green-900 border-green-500'
                        : selections.get(errorIndex) === option && option !== error.correction
                          ? 'bg-red-100 dark:bg-red-900 border-red-500'
                          : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                      : selections.get(errorIndex) === option
                        ? 'bg-blue-100 dark:bg-blue-900 border-blue-500'
                        : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
                  } hover:opacity-80 disabled:opacity-100`}
                  aria-pressed={selections.get(errorIndex) === option}
                >
                  <span className="font-medium text-gray-800 dark:text-gray-100">{option}</span>
                </button>
              ))}
            </div>
          </div>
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
          {!isCorrect && (
            <p className="text-red-700 dark:text-red-300 mt-2">
              Você acertou {correctCount} de {totalErrors} erros.
              {totalErrors > 1 && ` Corrija os outros ${totalErrors - correctCount}.`}
            </p>
          )}
        </div>
      )}

      {/* Explanation Section */}
      {showExplanation && showAnswer && (
        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
          <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">Explicação</h4>
          <p className="text-sm text-blue-700 dark:text-blue-300">
            {exercise.errors.map((error, index) => (
              <span key={index}>
                <span>
                  <strong>Error {index + 1}:</strong> [{error.correction}] -
                  {error.type === 'grammar'
                    ? ' erro de estrutura gramatical'
                    : error.type === 'vocabulary'
                      ? ' erro de vocabulário'
                      : ' erro de pronúncia'}
                </span>
                {index < exercise.errors.length - 1 ? ' | ' : '.'}
              </span>
            ))}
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
              disabled={selections.size === 0}
              className="px-6 py-2 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Verificar novamente
            </button>
          )
        ) : (
          <button
            onClick={handleCheck}
            disabled={selections.size === 0}
            className="px-6 py-2 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Verificar
          </button>
        )}
      </div>
    </div>
  );
};