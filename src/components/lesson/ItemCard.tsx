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
      <p lang='de' className='text-2xl font-bold' id={`item-${item.id}-german`}>{item.german}</p>
      <p className='text-lg' id={`item-${item.id}-portuguese`}>{item.portuguese}</p>
      <p className='text-sm' id={`item-${item.id}-pronunciation`}>
        Pronúncia aproximada: <em>{item.pronunciationApproximation}</em>
      </p>
      <details className='text-sm'>
        <summary id={`item-${item.id}-ipa-summary`}>Ver IPA</summary>
        <div id={`item-${item.id}-ipa`}>{item.ipa}</div>
      </details>
      <AudioButton item={item} />
      {notes.map(
        ([label, text]) =>
          text && (
            <p key={label} className='text-sm' id={`item-${item.id}-${label.toLowerCase()}`}>
              <strong>{label}:</strong> {text}
            </p>
          ),
      )}
    </article>
  );
}
