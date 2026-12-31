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
      <footer className='flex justify-end'>
        <button
          onClick={onNext}
          className='rounded-md bg-soul-red px-6 py-3 text-sm font-medium text-white hover:bg-soul-red-dark transition-colors'
        >
          {itemIndex === lesson.items.length - 1
            ? 'Ir para a prática guiada'
            : 'Próximo item'}
        </button>
      </footer>
    </div>
  );
}