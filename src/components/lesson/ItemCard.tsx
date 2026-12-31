import type { LearningItem } from '../../types/lesson';
import { AudioButton } from './AudioButton';

export function ItemCard({ item }: { item: LearningItem }) {
  const notes = [
    ['Contexto', item.context],
    ['Vocabulário', item.vocabularyNotes],
    ['Gramática', item.grammarNotes],
    ['Uso', item.usageNotes],
  ];

  return (
    <article className='space-y-3 rounded-xl border p-5'>
      <p lang='de' className='text-2xl font-bold'>{item.german}</p>
      <p className='text-lg'>{item.portuguese}</p>
      <p className='text-sm'>
        Pronúncia aproximada: <em>{item.pronunciationApproximation}</em>
      </p>
      <details className='text-sm'>
        <summary>Ver IPA</summary>
        {item.ipa}
      </details>
      <AudioButton item={item} />
      {notes.map(
        ([label, text]) =>
          text && (
            <p key={label} className='text-sm'>
              <strong>{label}:</strong> {text}
            </p>
          ),
      )}
    </article>
  );
}
