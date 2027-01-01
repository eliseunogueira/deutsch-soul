import type { LearningItem } from '../../types/lesson';
import { AudioButton } from './AudioButton';
import { GenderBadge } from './GenderBadge';

export function ItemCard({ item }: { item: LearningItem }) {
  const notes = [
    ['Contexto', item.context],
    ['Vocabulário', item.vocabularyNotes],
    ['Gramática', item.grammarNotes],
    ['Uso', item.usageNotes],
  ];

  const hasGender = item.genderStyle !== undefined;

  return (
    <article className={`space-y-3 rounded border bg-white p-5 shadow-sm ${
      hasGender ? 'border-transparent' : 'border-neutral-200/60'
    }`}>
      {hasGender && (
        <GenderBadge
          gender={item.genderStyle}
          showLabel={true}
          showTranslation={true}
          className="mb-2"
        />
      )}
      <p lang='de' className='text-2xl font-serif font-bold text-neutral-900' id={`item-${item.id}-german`}>{item.german}</p>
      <p className='text-lg text-neutral-800' id={`item-${item.id}-portuguese`}>{item.portuguese}</p>
      <p className='text-sm text-[var(--color-text-sub)]' id={`item-${item.id}-pronunciation`}>
        Pronúncia aproximada: <em className='text-neutral-700'>{item.pronunciationApproximation}</em>
      </p>
      <details className='text-sm'>
        <summary className='cursor-pointer underline text-[var(--color-action)] hover:text-[var(--color-brand)]' id={`item-${item.id}-ipa-summary`}>Ver IPA</summary>
        <div id={`item-${item.id}-ipa`} className='mt-1 font-mono text-sm text-neutral-700'>{item.ipa}</div>
      </details>
      <AudioButton item={item} />
      {notes.map(([label, text]) => {
        if (!text || !label) return null;
        return (
          <p key={label} className='text-sm text-neutral-700' id={`item-${item.id}-${label.toLowerCase()}`}>
            <strong className='text-neutral-900'>{label}:</strong> {text}
          </p>
        );
      })}
    </article>
  );
}