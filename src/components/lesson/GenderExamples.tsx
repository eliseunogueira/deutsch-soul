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
    <section className="space-y-6">
      <header>
        <h2 className="text-2xl font-serif font-bold text-neutral-900 mb-2">
          Cores por Gênero Gramatical
        </h2>
        <p className="text-sm text-[var(--color-text-sub)]">
          Cada gênero tem uma cor distinta para ajudar na memorização:
        </p>
      </header>

      {/* Legend */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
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
            className={`rounded-lg border bg-white p-4 transition-shadow hover:shadow-md ${
              item.gender === 'masculine' ? 'border-blue-200' :
              item.gender === 'feminine' ? 'border-pink-200' :
              item.gender === 'neuter' ? 'border-emerald-200' :
              'border-amber-200'
            }`}
          >
            <div className="flex items-start gap-3">
              <GenderBadge gender={item.gender} className="flex-shrink-0" />
              <div className="flex-1">
                <p className="text-2xl font-serif font-bold text-neutral-900 mb-1" lang="de">
                  {item.german}
                </p>
                <p className="text-base text-neutral-700 mb-2">{item.portuguese}</p>
                <p className="text-sm text-[var(--color-text-sub)]">
                  Pronúncia: <em className="text-neutral-600">{item.pronunciationApproximation}</em> ({item.ipa})
                </p>
              </div>
              {showInLessonContext && onSelectItem && (
                <button
                  onClick={() => onSelectItem(item.id)}
                  className="px-3 py-1 text-xs rounded border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 transition-colors"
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
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
          <h3 className="text-lg font-semibold text-amber-800 mb-2 font-serif">
            💡 Dica para falantes de português
          </h3>
          <p className="text-sm text-amber-700">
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

function GenderLegend({ gender }: GenderLegendProps) {
  const config = {
    masculine: { label: 'der', translation: 'masculino', icon: '♂', color: 'blue' },
    feminine: { label: 'die', translation: 'feminino', icon: '♀', color: 'pink' },
    neuter: { label: 'das', translation: 'neutro', icon: '⚪', color: 'emerald' },
    plural: { label: 'die', translation: 'plural', icon: '🧩', color: 'amber' },
  }[gender];

  return (
    <div className="flex items-center gap-2 p-3 rounded-lg bg-gray-50 dark:bg-gray-900">
      <span className={`text-${config.color}-600 dark:text-${config.color}-400`}>
        {config.icon}
      </span>
      <div>
        <span className="font-medium text-gray-900 dark:text-gray-100">
          {config.label} ({config.translation})
        </span>
        <GenderBadge gender={gender} />
      </div>
    </div>
  );
}