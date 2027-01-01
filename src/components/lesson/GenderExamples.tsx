/**
 * GenderExamples Component
 * Visual demonstration of German gender styling for learners
 * Shows all three grammatical genders with examples
 */

import type { GermanGender } from '../../types/lesson';
import { GenderBadge } from './GenderBadge';

interface GenderExamplesProps {
  showInLessonContext?: boolean;
  onSelectItem?: (itemId: string) => void;
}

const exampleItems = [
  {
    id: 'demo-01',
    german: 'der Mann',
    portuguese: 'o homem',
    gender: 'masculine' as GermanGender,
    pronunciationApproximation: 'dâr Mann',
    ipa: '/dɛɐ̯ ˈman/',
  },
  {
    id: 'demo-02',
    german: 'die Frau',
    portuguese: 'a mulher',
    gender: 'feminine' as GermanGender,
    pronunciationApproximation: 'di Frau',
    ipa: '/di ˈfʁaʊ̯/',
  },
  {
    id: 'demo-03',
    german: 'das Kind',
    portuguese: 'a criança (neutro)',
    gender: 'neuter' as GermanGender,
    pronunciationApproximation: 'das Kind',
    ipa: '/das ˈkɪnt/',
  },
  {
    id: 'demo-04',
    german: 'die Tische',
    portuguese: 'as mesas (plural)',
    gender: 'plural' as GermanGender,
    pronunciationApproximation: 'di TÍ-she',
    ipa: '/diː ˈtɪʃə/',
  },
];

export function GenderExamples({ showInLessonContext = false, onSelectItem }: GenderExamplesProps) {
  return (
    <section className="space-y-8">
      <header>
        <h2 className="text-2xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-2">
          Cores por Gênero Gramatical
        </h2>
        <p className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
          Cada gênero tem uma cor distinta para ajudar na memorização:
        </p>
      </header>

      {/* Legend */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        <GenderLegend gender="masculine" />
        <GenderLegend gender="feminine" />
        <GenderLegend gender="neuter" />
        <GenderLegend gender="plural" />
      </div>

      {/* Examples */}
      <div className="space-y-4">
        {exampleItems.map((item, idx) => (
          <div
            key={item.id}
            className={`rounded-xl border-2 bg-white dark:bg-neutral-900 p-4 transition-shadow duration-200 hover:shadow-md ${
              item.gender === 'masculine' ? 'border-blue-200 dark:border-blue-800' :
              item.gender === 'feminine' ? 'border-pink-200 dark:border-pink-800' :
              item.gender === 'neuter' ? 'border-emerald-200 dark:border-emerald-800' :
              'border-amber-200 dark:border-amber-800'
            }`}
          >
            <div className="flex items-start gap-3">
              <GenderBadge gender={item.gender} variant="subtle" />
              <div className="flex-1">
                <p className="text-2xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-1" lang="de">
                  {item.german}
                </p>
                <p className="text-base text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] mb-2">{item.portuguese}</p>
                <p className="text-sm text-[var(--color-text-disabled)] dark:text-[var(--color-text-disabled)]">
                  Pronúncia: <code className="font-mono text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded">
                    {item.pronunciationApproximation}
                  </code>
                  {' '}
                  <span className="opacity-60">({item.ipa})</span>
                </p>
              </div>
              {showInLessonContext && onSelectItem && (
                <button
                  onClick={() => onSelectItem(item.id)}
                  className="self-start rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-1.5 text-xs font-medium text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)]"
                >
                  Ver item
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Note for Portuguese speakers */}
      {showInLessonContext && (
        <div className="rounded-xl border-2 border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20 p-5">
          <h3 className="text-lg font-semibold text-amber-800 dark:text-amber-400 mb-2 font-serif flex items-center gap-2">
            <span>💡</span>
            <span>Dica para falantes de português</span>
          </h3>
          <p className="text-sm text-amber-700 dark:text-amber-300">
            O português não tem o conceito de gênero gramatical como o alemão.
            Em alemão, <strong>os artigos mudam</strong> (der/die/das) e
            <strong>os substantivos ficam em vermelho</strong> quando estão
            corretos ou em azul quando estão sendo introduzidos. Use as cores
            como referência visual para lembrar o gênero de cada palavra!
          </p>
        </div>
      )}
    </section>
  );
}

interface GenderLegendProps {
  gender: GermanGender;
}

const genderConfig: Record<GermanGender, { label: string; translation: string; icon: string; colorClass: string }> = {
  masculine: { label: 'der', translation: 'masculino', icon: '♂', colorClass: 'blue' },
  feminine: { label: 'die', translation: 'feminino', icon: '♀', colorClass: 'pink' },
  neuter: { label: 'das', translation: 'neutro', icon: '⚪', colorClass: 'emerald' },
  plural: { label: 'die', translation: 'plural', icon: '🧩', colorClass: 'amber' },
};

function GenderLegend({ gender }: GenderLegendProps) {
  const config = genderConfig[gender];
  const colorClasses = {
    blue: 'text-blue-600 dark:text-blue-400',
    pink: 'text-pink-600 dark:text-pink-400',
    emerald: 'text-emerald-600 dark:text-emerald-400',
    amber: 'text-amber-600 dark:text-amber-400',
  };

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
      <span className={`text-2xl ${colorClasses[config.colorClass as keyof typeof colorClasses]}`}>
        {config.icon}
      </span>
      <div>
        <span className="font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">
          {config.label} ({config.translation})
        </span>
        <GenderBadge gender={gender} />
      </div>
    </div>
  );
}