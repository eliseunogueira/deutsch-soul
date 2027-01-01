/**
 * PerceptionExercise Component
 * ABX, Same/Diff, and Odd One Out exercise interface
 */

import { useState } from 'react';
import type { ABXTest, SameDiffTest, OddOneOutTest } from '../types/exercises';
import { useAudioPlayback } from '../hooks/useAudioPlayback';

type PerceptionTest = ABXTest | SameDiffTest | OddOneOutTest;

interface PerceptionExerciseProps {
  test: PerceptionTest;
  onComplete: (answer: string | number, correct: boolean) => void;
  showExplanation?: boolean;
  onNext?: () => void;
}

export const PerceptionExercise: React.FC<PerceptionExerciseProps> = ({
  test,
  onComplete,
  showExplanation = true,
  onNext
}) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const { play, stop, isPlaying } = useAudioPlayback();

  const handlePlay = async (audioId: string) => {
    if (isPlaying) {
      stop();
    }
    await play(audioId);
  };

  const handleSelect = (index: number) => {
    if (!submitted) {
      setSelected(index);
    }
  };

  const handleReset = () => {
    setSelected(null);
    setSubmitted(false);
  };

  // Type guards
  const isABXTest = (t: PerceptionTest): t is ABXTest => t.type === 'abx';
  const isSameDiffTest = (t: PerceptionTest): t is SameDiffTest => t.type === 'same-diff';
  const isOddOneOutTest = (t: PerceptionTest): t is OddOneOutTest => t.type === 'odd-one-out';

  if (isABXTest(test)) {
    // ABX: selected is the index (0=A or 1=B), compare to correctAnswer which is 'A' or 'B'
    const handleCheck = () => {
      if (selected !== null && !submitted) {
        const isCorrect = (selected === 0 && test.correctAnswer === 'A') ||
                         (selected === 1 && test.correctAnswer === 'B');
        setSubmitted(true);
        onComplete(selected === 0 ? 'A' : 'B', isCorrect);
      }
    };

    return (
      <div className="max-w-md mx-auto">
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Qual é igual?
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Selecione A ou B
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <button
              onClick={() => handlePlay(test.audioA)}
              className="w-24 h-24 mx-auto mb-2 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
            >
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">A</span>
            </button>
            <span className="text-sm text-gray-600 dark:text-gray-300">Opção A</span>
          </div>

          <div className="text-center flex flex-col items-center justify-center">
            <span className="text-6xl font-bold text-gray-400 mb-4">≠</span>
            <button
              onClick={handleCheck}
              disabled={selected === null}
              className="px-6 py-3 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Verificar
            </button>
          </div>

          <div className="text-center">
            <button
              onClick={() => handlePlay(test.audioB)}
              className="w-24 h-24 mx-auto mb-2 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
            >
              <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">B</span>
            </button>
            <span className="text-sm text-gray-600 dark:text-gray-300">Opção B</span>
          </div>
        </div>

        {selected !== null && submitted && (
          <div className="text-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <span className="font-medium text-gray-700 dark:text-gray-200">
              Você selecionou: <span className={`font-bold ${(selected === 0 && test.correctAnswer === 'A') || (selected === 1 && test.correctAnswer === 'B') ? 'text-green-600' : 'text-red-600'}`}>
                {((selected === 0 && test.correctAnswer === 'A') || (selected === 1 && test.correctAnswer === 'B')) ? 'Correto!' : 'Incorreto!'}
              </span>
            </span>
          </div>
        )}

        {showExplanation && submitted && (
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
            <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">Explicação</h4>
            <p className="text-sm text-blue-700 dark:text-blue-300">{test.explanation}</p>
          </div>
        )}

        <div className="mt-6 flex justify-between">
          <button
            onClick={handleReset}
            className="px-4 py-2 text-sm rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Reiniciar
          </button>
          <button
            onClick={handleCheck}
            disabled={selected === null}
            className="px-6 py-2 rounded-full bg-green-500 text-white font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Verificar
          </button>
        </div>
      </div>
    );
  }

  if (isSameDiffTest(test)) {
    // Same/Diff: check if selected answer matches correctAnswer array
    const handleCheck = () => {
      if (selected !== null && !submitted) {
        const isCorrect = test.correctAnswer.includes(selected);
        setSubmitted(true);
        onComplete(selected, isCorrect);
      }
    };

    return (
      <div className="max-w-md mx-auto">
        <div className="text-center mb-6">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
            São iguais ou diferentes?
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Ouça todos e classifique cada par
          </p>
        </div>

        <div className="space-y-3">
          {test.audioIds.map((audioId: string, idx: number) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <button
                onClick={() => handlePlay(audioId)}
                className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
              >
                <span className="font-bold text-blue-600 dark:text-blue-400">{idx + 1}</span>
              </button>
              <div className="flex-1 text-center">
                <span className="text-gray-700 dark:text-gray-200">Áudio {idx + 1}</span>
              </div>
              <button
                onClick={() => handleSelect(idx)}
                disabled={submitted}
                className={`px-4 py-2 rounded-full font-medium transition-colors ${selected === idx ? 'bg-blue-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200'}`}
              >
                {selected === idx ? (test.answers[idx] === 'same' ? 'Igual' : 'Diferente') : test.answers[idx]}
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleCheck}
            disabled={selected === null}
            className="flex-1 px-4 py-3 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Verificar
          </button>
          <button
            onClick={handleReset}
            className="flex-1 px-4 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-full font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Reiniciar
          </button>
        </div>

        {showExplanation && submitted && (
          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
            <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">Explicação</h4>
            <p className="text-sm text-blue-700 dark:text-blue-300">{test.explanation}</p>
          </div>
        )}
      </div>
    );
  }

  // Odd One Out
  const handleCheck = () => {
    if (selected !== null && !submitted) {
      setSubmitted(true);
      onComplete(selected, selected === test.correctAnswer);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Qual é diferente?
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Um som é diferente dos outros
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {test.audioIds.map((audioId: string, idx: number) => (
          <button
            key={idx}
            onClick={() => handlePlay(audioId)}
            className={`p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border-2 transition-all ${
              submitted && selected === test.correctAnswer ? 'border-green-500' : 'border-gray-200 dark:border-gray-700'
            } ${submitted && idx === test.correctAnswer && selected !== test.correctAnswer ? 'border-red-500' : ''}`}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-2 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold text-blue-600 dark:text-blue-400">{idx + 1}</span>
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-300">Áudio {idx + 1}</span>
            </div>
          </button>
        ))}
      </div>

      {submitted && (
        <div className="text-center p-4 bg-green-50 dark:bg-green-900 rounded-lg">
          <h4 className="text-lg font-semibold text-green-800 dark:text-green-200 mb-2">
            {selected === test.correctAnswer ? 'Correto!' : 'Incorreto!'}
          </h4>
          <p className="text-green-700 dark:text-green-300">
            A resposta correta foi o áudio {test.correctAnswer + 1}
          </p>
        </div>
      )}

      <div className="flex gap-3">
        {!submitted && (
          <button
            onClick={handleCheck}
            disabled={selected === null}
            className="flex-1 px-4 py-3 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Verificar
          </button>
        )}
        <button
          onClick={handleReset}
          className="flex-1 px-4 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-full font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          Reiniciar
        </button>
      </div>

      {showExplanation && submitted && (
        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900 rounded-lg">
          <h4 className="text-sm font-medium text-blue-800 dark:text-blue-200 mb-2">Explicação</h4>
          <p className="text-sm text-blue-700 dark:text-blue-300">{test.explanation}</p>
        </div>
      )}
    </div>
  );
};