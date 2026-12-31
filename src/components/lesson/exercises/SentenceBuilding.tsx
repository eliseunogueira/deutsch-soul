// src/components/lesson/exercises/SentenceBuilding.tsx
import { useState, useMemo } from 'react';
import type { SentenceBuildingExercise } from '../../../types/lesson';
import { FeedbackPanel } from '../FeedbackPanel';
import { shuffle } from '../../../utils/shuffle';

interface WordToken {
  id: string; // ID único por ficha, independente do texto
  text: string;
}

interface SentenceBuildingProps {
  exercise: SentenceBuildingExercise;
  onSubmitResult: (correct: boolean, userAnswer: string) => void;
  onAdvance: () => void;
}

export function SentenceBuilding({
  exercise,
  onSubmitResult,
  onAdvance,
}: SentenceBuildingProps) {
  // Cria tokens com IDs únicos e embaralha na inicialização
  const initialTokens = useMemo(() => {
    const tokens: WordToken[] = exercise.words.map((text, index) => ({
      id: `${exercise.id}-word-${index}-${text}`, // ID único mesmo para textos duplicados
      text,
    }));
    return shuffle(tokens);
  }, [exercise.id, exercise.words]);

  const [selectedWords, setSelectedWords] = useState<WordToken[]>([]);
  const [availableWords, setAvailableWords] =
    useState<WordToken[]>(initialTokens);
  const [submitted, setSubmitted] = useState(false);
  const [lastResult, setLastResult] = useState<boolean | null>(null);

  const handleWordClick = (token: WordToken) => {
    if (submitted) return;
    setSelectedWords((prev) => [...prev, token]);
    setAvailableWords((prev) => prev.filter((t) => t.id !== token.id));
  };

  const handleWordRemove = (token: WordToken) => {
    if (submitted) return;
    setAvailableWords((prev) => [...prev, token]);
    setSelectedWords((prev) => prev.filter((t) => t.id !== token.id));
  };

  const handleReset = () => {
    if (submitted) return;
    setSelectedWords([]);
    setAvailableWords(initialTokens);
  };

  const checkAnswer = () => {
    if (selectedWords.length === 0) return;

    const userSentence = selectedWords.map((t) => t.text).join(' ');
    const correctSentence = exercise.correctOrder.join(' ');
    const isCorrect = userSentence === correctSentence;

    setSubmitted(true);
    setLastResult(isCorrect);
    onSubmitResult(isCorrect, userSentence);
  };

  if (submitted && lastResult !== null) {
    const userSentence = selectedWords.map((t) => t.text).join(' ');
    return (
      <FeedbackPanel
        exercise={exercise}
        isCorrect={lastResult}
        userAnswer={userSentence}
        onRetry={() => {
          setSubmitted(false);
          setLastResult(null);
          setSelectedWords([]);
          setAvailableWords(initialTokens);
        }}
        onAdvance={onAdvance}
      />
    );
  }

  return (
    <div className='space-y-4'>
      <p className='text-lg font-medium' id={`exercise-${exercise.id}-prompt`}>{exercise.prompt}</p>

      {/* Área de construção */}
      <div
        role="list"
        aria-label="Palavras selecionadas"
        className='min-h-[60px] rounded-lg border-2 border-dashed border-red-200 bg-red-50 p-3'
      >
        {selectedWords.length === 0 ? (
          <p className='text-sm text-gray-400 italic'>
            Clique nas palavras abaixo para construir a frase
          </p>
        ) : (
          <div className='flex flex-wrap gap-2'>
            {selectedWords.map((token) => (
              <button
                key={token.id}
                role="listitem"
                onClick={() => handleWordRemove(token)}
                className='rounded-md bg-soul-red px-3 py-1.5 text-sm font-medium text-white hover:bg-soul-red-dark transition-colors focus:outline-none focus:ring-2 focus:ring-soul-red'
              >
                {token.text}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Palavras disponíveis */}
      <div role="list" aria-label="Palavras disponíveis" className='flex flex-wrap gap-2'>
        {availableWords.map((token) => (
          <button
            key={token.id}
            role="listitem"
            onClick={() => handleWordClick(token)}
            className='rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-soul-red'
          >
            {token.text}
          </button>
        ))}
      </div>

      {/* Ações */}
      <div className='flex gap-2'>
        <button
          onClick={handleReset}
          disabled={selectedWords.length === 0}
          className='flex-1 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition-colors focus:outline-none focus:ring-2 focus:ring-soul-red'>
          Recomeçar
        </button>
        <button
          onClick={checkAnswer}
          disabled={selectedWords.length === 0}
          className='flex-1 rounded-md bg-soul-red px-4 py-2 text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-soul-red-dark transition-colors focus:outline-none focus:ring-2 focus:ring-soul-red'>
          Verificar ordem
        </button>
      </div>
    </div>
  );
}
