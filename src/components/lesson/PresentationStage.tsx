// src/components/lesson/PresentationStage.tsx
import type { Lesson } from '../../types/lesson';
import { ItemCard } from './ItemCard';

interface Props {
  lesson: Lesson;
  itemIndex: number;
  onNext: () => void;
}

export function PresentationStage({ lesson, itemIndex, onNext }: Props) {
  const item = lesson.items[itemIndex];

  return (
    <div className='space-y-5'>
      <ItemCard key={item.id} item={item} />
      <footer className='flex justify-end border-t border-neutral-200/60 pt-3'>
        <button
          onClick={onNext}
          className='inline-flex items-center justify-center rounded border border-[var(--color-brand)] bg-[var(--color-brand)] px-5 py-2 text-sm font-medium text-white hover:bg-[var(--color-brand-light)] transition-colors'
        >
          {itemIndex === lesson.items.length - 1
            ? 'Ir para a prática guiada'
            : 'Próximo item'}
        </button>
      </footer>
    </div>
  );
}