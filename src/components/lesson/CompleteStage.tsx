// src/components/lesson/CompleteStage.tsx
import type { Lesson } from '../../types/lesson';

interface Props {
  lesson: Lesson;
  onRestart: () => void;
}

export function CompleteStage({ lesson, onRestart }: Props) {
  return (
    <section className='mx-auto max-w-[600px] space-y-6 p-4 text-center'>
      <h1 className='text-2xl font-serif font-bold text-emerald-700'>
        Lição Concluída! 🎉
      </h1>
      <p className='text-base text-[var(--color-text-sub)]'>
        Você completou "{lesson.title}". Suas tentativas foram salvas.
      </p>
      <button
        onClick={onRestart}
        className='inline-flex items-center justify-center rounded border border-[var(--color-brand)] bg-[var(--color-brand)] px-6 py-3 text-sm font-medium text-white hover:bg-[var(--color-brand-light)] transition-colors'
      >
        Voltar ao início
      </button>
    </section>
  );
}