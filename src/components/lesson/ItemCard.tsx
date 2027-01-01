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
    <article className="group relative overflow-hidden rounded-xl border border-neutral-200/60 bg-white dark:bg-neutral-900 dark:shadow-md transition-shadow duration-200 hover:shadow-md dark:hover:shadow-lg">
      {/* Linha fina superior com cor da marca */}
      <div className="absolute inset-x-0 top-0 h-0.5 bg-[var(--color-brand)] origin-left transition-transform duration-300" />

      <div className="p-6">
        {/* Gênero como badge sutil no canto superior direito */}
        {hasGender && (
          <div className="absolute top-4 right-4">
            <GenderBadge
              gender={item.genderStyle}
              showLabel={true}
              showTranslation={true}
              variant="subtle"
            />
          </div>
        )}

        {/* Texto alemão em fonte serifada elegante */}
        <p
          lang="de"
          className="text-2xl font-serif font-semibold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-2"
          id={`item-${item.id}-german`}
        >
          {item.german}
        </p>

        {/* Tradução em cinza mais claro */}
        <p className="text-lg text-[var(--color-text-secondary)] dark:text-[var(--color-text-secondary)] mb-3" id={`item-${item.id}-portuguese`}>
          {item.portuguese}
        </p>

        {/* Pronúncia com destaque sutil */}
        <div className="text-sm text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)] mb-4">
          <span className="opacity-60">Pronúncia:</span>
          <code className="ml-2 px-2 py-0.5 bg-neutral-100 dark:bg-neutral-800 rounded font-mono text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
            {item.pronunciationApproximation}
          </code>
        </div>

        {/* IPA expandido */}
        <details className="border-t border-neutral-200/60 dark:border-neutral-800 pt-3">
          <summary className="text-sm font-medium cursor-pointer underline text-[var(--color-brand)] hover:text-[var(--color-brand-dark)] dark:text-[var(--color-brand-light)] dark:hover:text-[var(--color-brand)]">
            Ver áudio e IPA
          </summary>
          <div className="mt-2">
            <div className="font-mono text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] mb-2">{item.ipa}</div>
            <AudioButton item={item} />
          </div>
        </details>

        {/* Notas adicionais */}
        {notes.map(([label, text]) => {
          if (!text || !label) return null;
          return (
            <p
              key={label}
              className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] mt-3"
              id={`item-${item.id}-${label.toLowerCase()}`}
            >
              <strong className="text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">{label}:</strong> {text}
            </p>
          );
        })}
      </div>
    </article>
  );
}