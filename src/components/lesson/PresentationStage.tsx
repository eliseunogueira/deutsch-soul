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
    <div className="space-y-6">
      {/* Botão voltar - no topo esquerdo quando há */}
      {onBack && (
        <div className="flex justify-start">
          <button
            onClick={onBack}
            className="text-sm font-medium text-[var(--color-action)] hover:underline dark:text-[var(--color-brand-light)] dark:hover:text-[var(--color-brand)] transition-colors"
          >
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
        className="w-full inline-flex items-center justify-center rounded-xl border-2 border-[var(--color-brand)] bg-[var(--color-brand)] px-5 py-3 text-sm font-medium text-white hover:bg-[var(--color-brand-dark)] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)] focus:ring-offset-0"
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
    <div className="rounded-xl border-2 border-neutral-200/60 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 shadow-sm hover:shadow-md transition-shadow duration-200">
      <div className="flex items-center gap-4">
        <VoiceSelector />
        {item.audio.tts?.enabled && (
          <div className="text-xs text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)]">
            TTS: {item.audio.tts.lang || 'de-DE'}
          </div>
        )}
      </div>
    </div>
  );
}