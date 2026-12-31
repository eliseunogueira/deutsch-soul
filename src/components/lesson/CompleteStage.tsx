// src/components/lesson/CompleteStage.tsx
import type { Lesson } from '../../types/lesson';

interface Props {
  lesson: Lesson;
  onRestart: () => void;
}

export function CompleteStage({ lesson, onRestart }: Props) {
  return (
    <section className='mx-auto max-w-2xl space-y-6 p-4 text-center'>
      <h1 className='text-2xl font-bold text-green-700'>
        Lição Concluída! 🎉
      </h1>
      <p className='text-base opacity-80'>
        Você completou "{lesson.title}". Suas tentativas foram salvas.
      </p>
      <button
        onClick={onRestart}
        className='rounded-md bg-soul-red px-6 py-3 text-sm font-medium text-white hover:bg-soul-red-dark transition-colors'
      >
        Voltar ao início
      </button>
    </section>
  );
}