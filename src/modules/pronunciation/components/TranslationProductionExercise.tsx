/**
 * TranslationProductionExercise Component
 * User hears and produces German pronunciation
 */

import { useState } from 'react';

// Map phoneme IDs to German example words for pronunciation practice
const phonemeToWord: Record<string, string> = {
  'phoneme_a_short': 'Mann',
  'phoneme_a_long': 'Vater',
  'phoneme_e_short': 'Bett',
  'phoneme_e_long': 'See',
  'phoneme_i_short': 'Mitte',
  'phoneme_i_long': 'wir',
  'phoneme_o_short': 'Gott',
  'phoneme_o_long': 'Boot',
  'phoneme_u_short': 'Mutter',
  'phoneme_u_long': 'Tuch',
  'phoneme_oe_short': 'öffnen',
  'phoneme_oe_long': 'schön',
  'phoneme_y_short': 'müde',
  'phoneme_y_long': 'Tür',
  'phoneme_au': 'Haus',
};

interface TranslationProductionExerciseProps {
  exercise: {
    id: string;
    prompt: string;
    expectedPhoneme: string;
    feedback: string;
  };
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
  const [speaking, setSpeaking] = useState(false);

  // Get the German word to pronounce for this exercise
  const germanWord = phonemeToWord[exercise.expectedPhoneme] || exercise.prompt;

  const handleSpeak = () => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    // First speak the prompt/question in Portuguese
    const utterance = new SpeechSynthesisUtterance(germanWord);
    utterance.lang = 'de-DE';
    utterance.rate = 0.9;

    utterance.onstart = () => setSpeaking(true);
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);

    window.speechSynthesis.speak(utterance);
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

      const isCorrect = isAnswerCorrect(userInput, germanWord);
      onComplete(userInput, isCorrect);
    }
  };

  const handleReset = () => {
    setUserInput('');
    setSubmitted(false);
    setShowAnswer(false);
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  };

  const correctAnswer = germanWord;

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

      {/* German Word Display */}
      <div className="text-center mb-6">
        <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg mb-4">
          <p className="text-2xl font-medium text-gray-800 dark:text-gray-100 mb-2">
            {showAnswer ? germanWord : 'Clique para ouvir a palavra'}
          </p>
          <button
            onClick={handleSpeak}
            disabled={speaking}
            className="w-12 h-12 mx-auto rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={speaking ? 'Parar' : 'Ouvir palavra'}
          >
            <span className="text-xl font-bold text-blue-600 dark:text-blue-400">
              {speaking ? '⏸' : '🔊'}
            </span>
          </button>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-300 text-center">
          {exercise.prompt}
        </p>
      </div>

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
          placeholder={showAnswer ? correctAnswer : 'Digite a palavra em alemão...'}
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
            disabled={!userInput.trim() || speaking}
            className="px-6 py-2 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Verificar
          </button>
        )}
      </div>
    </div>
  );
};