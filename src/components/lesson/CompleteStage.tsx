// src/components/lesson/CompleteStage.tsx
import type { Lesson } from '../../types/lesson';

interface Props {
  lesson: Lesson;
  onRestart: () => void;
  onBack?: () => void;
}

export function CompleteStage({ lesson, onRestart, onBack }: Props) {
  return (
    <section className='mx-auto max-w-[600px] space-y-6 p-4 text-center'>
      <h1 className='text-2xl font-serif font-bold text-emerald-700'>
        Lição Concluída! 🎉
      </h1>
      <p className='text-base text-[var(--color-text-sub)]'>
        Você completou "{lesson.title}". Suas tentativas foram salvas.
      </p>
      <div className='flex gap-3 justify-center'>
        <button
          onClick={onRestart}
          className='inline-flex items-center justify-center rounded border border-[var(--color-brand)] bg-[var(--color-brand)] px-6 py-3 text-sm font-medium text-white hover:bg-[var(--color-brand-light)] transition-colors'
        >
          Reiniciar
        </button>
        {onBack && (
          <button
            onClick={onBack}
            className='inline-flex items-center justify-center rounded border border-neutral-300 bg-white px-6 py-3 text-sm font-medium text-neutral-700 hover:bg-gray-50 transition-colors'
          >
            ← Voltar
          </button>
        )}
      </div>
    </section>
  );
}