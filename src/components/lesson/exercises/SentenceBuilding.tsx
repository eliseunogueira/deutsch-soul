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
    <div className="space-y-5">
      <p className="text-lg font-serif font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]" id={`exercise-${exercise.id}-prompt`}>
        {exercise.prompt}
      </p>

      {/* Área de construção */}
      <div
        role="list"
        aria-label="Palavras selecionadas"
        className="min-h-[70px] rounded-xl border-2 border-dashed border-amber-300 dark:border-amber-600 bg-amber-50 dark:bg-amber-900/20 p-4"
      >
        {selectedWords.length === 0 ? (
          <p className="text-sm text-amber-700 dark:text-amber-300 italic">
            Clique nas palavras abaixo para construir a frase
          </p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {selectedWords.map((token) => (
              <button
                key={token.id}
                role="listitem"
                onClick={() => handleWordRemove(token)}
                className="rounded-lg bg-[var(--color-brand)] px-3 py-1.5 text-sm font-medium text-white hover:bg-[var(--color-brand-dark)] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)]"
              >
                {token.text}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Palavras disponíveis */}
      <div role="list" aria-label="Palavras disponíveis" className="flex flex-wrap gap-2">
        {availableWords.map((token) => (
          <button
            key={token.id}
            role="listitem"
            onClick={() => handleWordClick(token)}
            className="rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-1.5 text-sm font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)]"
          >
            {token.text}
          </button>
        ))}
      </div>

      {/* Ações */}
      <div className="flex gap-3">
        <button
          onClick={handleReset}
          disabled={selectedWords.length === 0}
          className="flex-1 rounded-lg border-2 border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-2.5 text-sm font-medium text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)]"
        >
          Recomeçar
        </button>
        <button
          onClick={checkAnswer}
          disabled={selectedWords.length === 0}
          className="flex-1 rounded-lg bg-[var(--color-brand)] px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[var(--color-brand-dark)] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)]"
        >
          Verificar ordem
        </button>
      </div>
    </div>
  );
}