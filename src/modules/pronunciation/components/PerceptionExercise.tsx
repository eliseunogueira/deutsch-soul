/**
 * PerceptionExercise Component
 * ABX, Same/Diff, and Odd One Out exercise interface
 */

import { useState } from 'react';
import type { ABXTest, SameDiffTest, OddOneOutTest } from '../types/exercises';

type PerceptionTest = ABXTest | SameDiffTest | OddOneOutTest;

interface PerceptionExerciseProps {
  test: PerceptionTest;
  onComplete: (answer: string | number, correct: boolean) => void;
  showExplanation?: boolean;
  onNext?: () => void;
}

// Map phoneme IDs to German example words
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
  'phoneme_oy': 'neu',
  'phoneme_ai': 'mein',
  'phoneme_sch': 'Schule',
  'phoneme_ch_ich': 'ich',
  'phoneme_ch_ach': 'Buch',
  'phoneme_p': 'Park',
  'phoneme_b': 'Bett',
  'phoneme_t': 'Tag',
  'phoneme_d': 'Da',
  'phoneme_k': 'Kind',
  'phoneme_g': 'gut',
  'phoneme_f': 'Fisch',
  'phoneme_v': 'Wasser',
  'phoneme_s': 'Haus',
  'phoneme_s_voiced': 'Sonne',
  'phoneme_pf': 'Pferd',
};

export const PerceptionExercise: React.FC<PerceptionExerciseProps> = ({
  test,
  onComplete,
  showExplanation = true,
  onNext
}) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  // Convert audioId to German word for speech synthesis
  const getWordFromAudioId = (audioId: string): string => {
    return phonemeToWord[audioId] || audioId.replace('phoneme_', '');
  };

  const handleSpeak = (audioId: string) => {
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const word = getWordFromAudioId(audioId);
    const utterance = new SpeechSynthesisUtterance(word);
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
        <div className="text-center mb-8">
          <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Qual é igual ao som X?
          </h3>
          <p className="text-gray-600 dark:text-gray-300">
            Ouça o som X e selecione a opção correspondente
          </p>
        </div>

        {/* Som Alvo X */}
        <div className="text-center mb-10">
          <button
            onClick={() => handleSpeak(test.audioX)}
            className="w-28 h-28 mx-auto bg-brand-500 bg-blue-600 rounded-full flex flex-col items-center justify-center hover:bg-blue-700 transition-all shadow-lg border-4 border-white dark:border-gray-800"
          >
            <span className="text-3xl font-bold text-white">X</span>
            <span className="text-xs text-blue-100 mt-1 font-medium uppercase tracking-wider">Ouvir Alvo</span>
          </button>
        </div>

        {/* Opções A e B */}
        <div className="grid grid-cols-2 gap-8 mb-8">
          <div className="text-center">
            <button
              onClick={() => {
                handleSpeak(test.audioA);
                if (!submitted) setSelected(0);
              }}
              className={`w-full aspect-square max-w-[120px] mx-auto mb-3 rounded-2xl flex flex-col items-center justify-center transition-all border-2 ${
                selected === 0
                  ? 'bg-blue-50 border-blue-500 dark:bg-blue-900/30'
                  : 'bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700 hover:border-gray-300'
              }`}
            >
              <span className={`text-2xl font-bold ${selected === 0 ? 'text-blue-600' : 'text-gray-400'}`}>A</span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200 mt-1">{getWordFromAudioId(test.audioA)}</span>
            </button>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Opção A</span>
          </div>

          <div className="text-center">
            <button
              onClick={() => {
                handleSpeak(test.audioB);
                if (!submitted) setSelected(1);
              }}
              className={`w-full aspect-square max-w-[120px] mx-auto mb-3 rounded-2xl flex flex-col items-center justify-center transition-all border-2 ${
                selected === 1
                  ? 'bg-blue-50 border-blue-500 dark:bg-blue-900/30'
                  : 'bg-gray-50 border-gray-200 dark:bg-gray-800 dark:border-gray-700 hover:border-gray-300'
              }`}
            >
              <span className={`text-2xl font-bold ${selected === 1 ? 'text-blue-600' : 'text-gray-400'}`}>B</span>
              <span className="text-sm font-medium text-gray-700 dark:text-gray-200 mt-1">{getWordFromAudioId(test.audioB)}</span>
            </button>
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-widest">Opção B</span>
          </div>
        </div>

        {submitted && (
          <div className={`text-center p-4 mb-6 rounded-xl border-2 ${
            ((selected === 0 && test.correctAnswer === 'A') || (selected === 1 && test.correctAnswer === 'B'))
              ? 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-300'
              : 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-300'
          }`}>
            <p className="font-bold text-lg mb-1">
              {((selected === 0 && test.correctAnswer === 'A') || (selected === 1 && test.correctAnswer === 'B')) ? '✓ Correto!' : '✗ Incorreto!'}
            </p>
            <p className="text-sm opacity-90">
              O som X era igual à opção <span className="font-bold">{test.correctAnswer}</span> ({test.correctAnswer === 'A' ? getWordFromAudioId(test.audioA) : getWordFromAudioId(test.audioB)})
            </p>
          </div>
        )}

        {showExplanation && submitted && (
          <div className="mb-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-800">
            <h4 className="text-sm font-bold text-blue-800 dark:text-blue-300 mb-1 uppercase tracking-tight">Dica de Pronúncia</h4>
            <p className="text-sm text-blue-700 dark:text-blue-400 leading-relaxed">{test.explanation}</p>
          </div>
        )}

        <div className="flex gap-4">
          <button
            onClick={handleReset}
            className="flex-1 px-6 py-3 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold hover:bg-gray-200 transition-colors"
          >
            Reiniciar
          </button>
          {!submitted ? (
            <button
              onClick={handleCheck}
              disabled={selected === null}
              className="flex-[2] px-6 py-3 bg-green-500 text-white rounded-xl font-bold hover:bg-green-600 disabled:opacity-50 disabled:grayscale transition-all shadow-md active:scale-95"
            >
              Verificar Resposta
            </button>
          ) : (
            onNext && (
              <button
                onClick={onNext}
                className="flex-[2] px-6 py-3 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95"
              >
                Próximo Exercício
              </button>
            )
          )}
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
                onClick={() => handleSpeak(audioId)}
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
            onClick={() => handleSpeak(audioId)}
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