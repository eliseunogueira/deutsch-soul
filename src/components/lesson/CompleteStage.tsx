// src/components/lesson/CompleteStage.tsx
import type { Lesson } from '../../types/lesson';

interface Props {
  lesson: Lesson;
  onRestart: () => void;
  onBack?: () => void;
}

export function CompleteStage({ lesson, onRestart, onBack }: Props) {
  return (
    <section className="mx-auto max-w-[600px] space-y-8 p-4 text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-success-light)] dark:bg-[var(--color-success-light)] mb-4">
        <span className="text-3xl">🎉</span>
      </div>

      <h1 className="text-3xl font-serif font-bold text-[var(--color-success)] dark:text-[var(--color-success-dark)]">
        Lição Concluída!
      </h1>

      <p className="text-base text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] max-w-md mx-auto">
        Você completou <strong className="font-serif text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">"{lesson.title}"</strong>. Suas tentativas foram salvas.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={onRestart}
          className="inline-flex items-center justify-center rounded-xl border-2 border-[var(--color-brand)] bg-[var(--color-brand)] px-6 py-3 text-sm font-medium text-white hover:bg-[var(--color-brand-dark)] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)] focus:ring-offset-0"
        >
          Reiniciar
        </button>
        {onBack && (
          <button
            onClick={onBack}
            className="inline-flex items-center justify-center rounded-xl border-2 border-[var(--color-border)] bg-white dark:bg-neutral-900 px-6 py-3 text-sm font-medium text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)] focus:ring-offset-0"
          >
            ← Voltar
          </button>
        )}
      </div>
    </section>
  );
}