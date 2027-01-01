// src/components/lesson/PresentationStage.tsx
import type { Lesson, LearningItem } from '../../types/lesson';
import { ItemCard } from './ItemCard';
import { VoiceSelector } from '../audio/VoiceSelector';

interface Props {
  lesson: Lesson;
  itemIndex: number;
  onNext: () => void;
  onBack?: () => void;
}

export function PresentationStage({ lesson, itemIndex, onNext, onBack }: Props) {
  const item: LearningItem = lesson.items[itemIndex];

  return (
    <div className='space-y-6'>
      {/* Botão voltar - no topo esquerdo quando há */}
      {onBack && (
        <div className="flex justify-start">
          <button
            onClick={onBack}
            className='text-sm font-medium text-[var(--color-action)] hover:underline'>
            ← Voltar
          </button>
        </div>
      )}

      {/* Audio Configuration - aparece primeiro */}
      <AudioConfigSection item={item} />

      {/* Conteúdo principal */}
      <ItemCard key={item.id} item={item} />

      {/* Ação final */}
      <button
        onClick={onNext}
        className='w-full inline-flex items-center justify-center rounded border border-[var(--color-brand)] bg-[var(--color-brand)] px-5 py-2 text-sm font-medium text-white hover:bg-[var(--color-brand-light)] transition-colors'
      >
        {itemIndex === lesson.items.length - 1
          ? 'Ir para a prática guiada'
          : 'Próximo item'}
      </button>
    </div>
  );
}

function AudioConfigSection({ item }: { item: LearningItem }) {
  return (
    <div className='rounded-lg border border-neutral-200/60 bg-white dark:bg-gray-800 p-4 shadow-sm'>
      <div className='flex items-center gap-3'>
        <VoiceSelector />
        {item.audio.tts?.enabled && (
          <div className='text-xs text-neutral-500 dark:text-neutral-400'>
            TTS: {item.audio.tts.lang || 'de-DE'}
          </div>
        )}
      </div>
    </div>
  );
}