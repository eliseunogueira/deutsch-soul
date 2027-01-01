/**
 * RecallExercise Component
 * Memory-based exercise where users see hints and type in what they remember
 */

import { useState } from 'react';
import type { RecallExercise as RecallExerciseData } from '../types/exercises';

interface RecallExerciseProps {
  exercise: RecallExerciseData;
  onComplete: (userInput: string, correct: boolean) => void;
  showExplanation?: boolean;
  onNext?: () => void;
}

/**
 * Normaliza texto para comparação: remove diacríticos, converte para minúsculas
 */
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

/**
 * Verifica se a resposta do usuário está correta com tolerância para:
 * - Diferenças de maiúsculas/minúsculas
 * - Acentos e diacríticos
 * - Pequenas variações de espaçamento
 */
function isAnswerCorrect(userInput: string, expectedAnswer: string): boolean {
  const normalizedUser = normalizeText(userInput.trim());
  const normalizedExpected = normalizeText(expectedAnswer.trim());

  // Match exato após normalização
  if (normalizedUser === normalizedExpected) {
    return true;
  }

  // Permitir variações de espaçamento múltiplo
  if (normalizedUser.replace(/\s+/g, ' ') === normalizedExpected.replace(/\s+/g, ' ')) {
    return true;
  }

  return false;
}

/**
 * Calculates similarity percentage between user input and expected answer
 */
function calculateSimilarity(userInput: string, expectedAnswer: string): number {
  const normalizedUser = normalizeText(userInput.trim());
  const normalizedExpected = normalizeText(expectedAnswer.trim());

  const maxLength = Math.max(normalizedUser.length, normalizedExpected.length);
  if (maxLength === 0) return 100;

  // Simple character-based similarity (Levenshtein-inspired)
  let matches = 0;
  const minLength = Math.min(normalizedUser.length, normalizedExpected.length);

  for (let i = 0; i < minLength; i++) {
    if (normalizedUser[i] === normalizedExpected[i]) {
      matches++;
    }
  }

  // Add bonus for same length
  const lengthBonus = Math.abs(normalizedUser.length - normalizedExpected.length) * 2;
  const score = ((matches + 10 - lengthBonus / 2) / maxLength) * 100;

  return Math.max(0, Math.min(100, score));
}

export const RecallExercise: React.FC<RecallExerciseProps> = ({
  exercise,
  onComplete,
  showExplanation = true,
  onNext
}) => {
  const [userInput, setUserInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [hintIndex, setHintIndex] = useState(0);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!submitted) {
      setUserInput(e.target.value);
    }
  };

  const handleShowHint = () => {
    if (hintIndex < exercise.hints.length - 1) {
      setHintIndex(prev => prev + 1);
    }
  };

  const handleRevealPhrase = () => {
    setShowAnswer(true);
  };

  const handleCheck = () => {
    if (userInput.trim() && !submitted) {
      setSubmitted(true);
      setShowAnswer(true);

      const isCorrect = isAnswerCorrect(userInput, exercise.germanPhrase);
      onComplete(userInput, isCorrect);
    }
  };

  const handleReset = () => {
    setUserInput('');
    setSubmitted(false);
    setShowAnswer(false);
    setHintIndex(0);
  };

  const correctAnswer = exercise.germanPhrase;
  const isCorrect = showAnswer && submitted && isAnswerCorrect(userInput, correctAnswer);
  const similarity = showAnswer && submitted ? calculateSimilarity(userInput, correctAnswer) : 0;

  return (
    <div className="max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Lembre-se da frase
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Use as dicas e tente lembrar a frase em alemão
        </p>
      </div>

      {/* Hints Section */}
      <div className="mb-6">
        <div className="text-center mb-4">
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Dicas ({hintIndex + 1}/{exercise.hints.length})
          </h4>
          <button
            onClick={handleShowHint}
            disabled={hintIndex >= exercise.hints.length - 1}
            className="px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {hintIndex < exercise.hints.length - 1 ? 'Próxima dica' : 'Dica concluída'}
          </button>
        </div>

        {/* Display current hint or all hints */}
        <div className="space-y-2">
          {exercise.hints.slice(0, hintIndex + 1).map((hint, index) => (
            <div
              key={index}
              className={`p-3 rounded-lg border transition-all ${
                index < hintIndex
                  ? 'bg-green-50 dark:bg-green-900 border-green-200 dark:border-green-800'
                  : 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
              }`}
            >
              <p className="text-sm text-gray-700 dark:text-gray-300">
                <span className="font-medium">Dica {index + 1}:</span> {hint}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* German Phrase Display (after enough hints or on reveal) */}
      {!showAnswer && (
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg text-center">
          <p className="text-lg font-medium text-gray-800 dark:text-gray-100">
            {exercise.hints[hintIndex]}
          </p>
        </div>
      )}

      {/* Text Input */}
      <div className="mb-6">
        <label htmlFor="recall-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Sua resposta:
        </label>
        <input
          type="text"
          id="recall-input"
          value={userInput}
          onChange={handleInputChange}
          placeholder="Digite a frase que você lembra..."
          disabled={submitted}
          className={`w-full p-3 rounded-lg border-2 transition-colors ${
            submitted
              ? isCorrect
                ? 'border-green-500 bg-green-50 dark:bg-green-900'
                : 'border-red-500 bg-red-50 dark:bg-red-900'
              : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-gray-400 dark:hover:border-gray-500'
          } text-gray-900 dark:text-gray-100 placeholder-gray-400 disabled:cursor-not-allowed`}
          autoFocus
        />
      </div>

      {/* Reveal Button (if answer not shown yet) */}
      {!showAnswer && (
        <div className="mb-6">
          <button
            onClick={handleRevealPhrase}
            className="w-full px-4 py-2 rounded-full bg-blue-500 text-white font-semibold hover:bg-blue-600 transition-colors"
          >
            Mostrar a frase
          </button>
        </div>
      )}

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
              {isCorrect ? 'Perfeito!' : 'Quase!'}
            </h4>
          </div>

          {!isCorrect && (
            <>
              <p className="text-red-700 dark:text-red-300 mt-2">
                A frase correta é: <span className="font-medium">{correctAnswer}</span>
              </p>
              {similarity > 0 && (
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Similaridade: {similarity.toFixed(0)}%
                </p>
              )}
            </>
          )}
        </div>
      )}

      {/* Explanation Section */}
      {showExplanation && showAnswer && (
        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
          <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">Explicação</h4>
          <p className="text-sm text-blue-700 dark:text-blue-300">
            "{exercise.germanPhrase}" é uma expressão útil em conversas cotidianas em alemão.
            Pratique a pronúncia e tente usá-la em situações reais.
          </p>
        </div>
      )}

      {/* Action Buttons */}
      <div className="mt-6 flex justify-between">
        <button
          onClick={handleReset}
          className="px-4 py-2 text-sm rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          disabled={submitted}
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
              onClick={() => setShowAnswer(true)}
              className="px-6 py-2 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 transition-colors"
            >
              Verificar novamente
            </button>
          )
        ) : (
          <button
            onClick={handleCheck}
            disabled={!userInput.trim()}
            className="px-6 py-2 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Verificar
          </button>
        )}
      </div>
    </div>
  );
};