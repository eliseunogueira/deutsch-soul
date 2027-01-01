/**
 * TranslationProductionExercise Component
 * User types translation of German text they hear
 */

import { useState } from 'react';
import type { ProductionExercise } from '../types/exercises';
import { useAudioPlayback } from '../hooks/useAudioPlayback';

interface TranslationProductionExerciseProps {
  exercise: ProductionExercise;
  onComplete: (answer: string, correct: boolean) => void;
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

  // Permitir trocas de acentos
  const userWithoutAccents = normalizedUser.replace(/[ãõáéíóúàèìòù]/g, match => ({
    'ã': 'a', 'õ': 'o', 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u',
    'à': 'a', 'è': 'e', 'ì': 'i', 'ò': 'o', 'ù': 'u'
  }[match] || match));

  if (userWithoutAccents === normalizedExpected) {
    return true;
  }

  return false;
}

export const TranslationProductionExercise: React.FC<TranslationProductionExerciseProps> = ({
  exercise,
  onComplete,
  showExplanation = true,
  onNext
}) => {
  const [userInput, setUserInput] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const { play, stop, isPlaying } = useAudioPlayback();

  const audioId = 'translationAudio_' + exercise.id;

  const handlePlay = async () => {
    if (isPlaying) {
      stop();
    }
    await play(audioId);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!submitted) {
      setUserInput(e.target.value);
    }
  };

  const handleCheck = () => {
    if (userInput.trim() && !submitted) {
      setSubmitted(true);
      setShowAnswer(true);

      const isCorrect = isAnswerCorrect(userInput, exercise.expectedPhoneme);
      onComplete(userInput, isCorrect);
    }
  };

  const handleReset = () => {
    setUserInput('');
    setSubmitted(false);
    setShowAnswer(false);
    stop();
  };

  const correctAnswer = exercise.expectedPhoneme;

  const isCorrect = showAnswer && submitted && isAnswerCorrect(userInput, correctAnswer);

  return (
    <div className="max-w-md mx-auto">
      {/* Header */}
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Produza a tradução
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Ouça e escreva a tradução correta para o alemão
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
            {exercise.prompt}
          </p>
        </div>
      )}

      {/* Text Input */}
      <div className="mb-6">
        <label htmlFor="translation-input" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          Sua tradução:
        </label>
        <input
          type="text"
          id="translation-input"
          value={userInput}
          onChange={handleInputChange}
          placeholder="Digite a tradução aqui..."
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
              A resposta correta é: <span className="font-medium">{correctAnswer}</span>
            </p>
          )}
        </div>
      )}

      {/* Explanation Section */}
      {showExplanation && showAnswer && (
        <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
          <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">Explicação</h4>
          <p className="text-sm text-blue-700 dark:text-blue-300">
            {exercise.feedback}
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