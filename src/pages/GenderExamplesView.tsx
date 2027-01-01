/**
 * GenderExamplesView - Standalone view for gender styling demonstration
 * This page can be accessed via navigation to see the gender styling in action
 */

import { GenderExamplesPage } from '../components/lesson/GenderExamplesPage';
import { ItemCard } from '../components/lesson/ItemCard';
import { PronunciationVoiceSelector } from '../modules/pronunciation/components/VoiceSelector';
import { lessons } from '../data/lessons';

export default function GenderExamplesView() {
  // Demo items with gender styling for preview
  const demoItems = lessons[0]?.items?.slice(0, 3) ?? [];

  return (
    <main className="min-h-screen pb-12 font-sans">
      {/* Header */}
      <header className="pt-8 pb-4 text-center border-b border-neutral-200/60 mb-6">
        <p className="text-3xl font-serif font-bold tracking-tight text-neutral-900">
          Deutsch<span className="text-[var(--color-brand)] font-sans">Soul</span>
        </p>
        <p className="text-xs uppercase tracking-widest text-[var(--color-text-sub)] mt-1">
          Guia de Gênero Gramatical
        </p>
      </header>

      {/* Voice Selector */}
      <div className="mx-auto max-w-[600px] px-4 mb-6">
        <PronunciationVoiceSelector showLabel={true} />
      </div>

      {/* Main content */}
      <div className="mx-auto max-w-[600px] px-4">
        {/* Gender Examples Page */}
        <GenderExamplesPage
          onBack={() => window.history.back()}
          showInLessonContext={true}
        />

        {/* Sample Lesson with Gender Styling */}
        <div className="mt-8">
          <h2 className="text-2xl font-serif font-bold text-neutral-900 mb-4">
            Exemplos em Lições
          </h2>
          <p className="text-sm text-[var(--color-text-sub)] mb-4">
            Itens da L01 com styling de gênero aplicado:
          </p>

          <div className="space-y-4">
            {demoItems.length > 0 ? (
              demoItems.map((item, idx) => (
                <div key={item.id} className="border border-neutral-200/60 rounded-lg p-4">
                  <div className="text-xs text-[var(--color-text-sub)] mb-2">
                    Item {idx + 1} de {demoItems.length}
                  </div>
                  <ItemCard item={item} />
                </div>
              ))
            ) : (
              <p className="text-sm text-neutral-500">
                Nenhum item de exemplo disponível.
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}