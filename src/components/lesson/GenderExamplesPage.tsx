/**
 * GenderExamplesPage Component
 * Standalone page demonstrating German gender styling
 * Can be used in lessons or as reference
 */

import { GenderExamples } from './GenderExamples';

interface GenderExamplesPageProps {
  onBack?: () => void;
  showInLessonContext?: boolean;
}

export function GenderExamplesPage({
  onBack,
  showInLessonContext = false,
}: GenderExamplesPageProps) {
  return (
    <section className="mx-auto max-w-[600px] space-y-6 p-4">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-serif font-bold text-neutral-900">
          Guia de Gênero Gramatical
        </h1>
        {onBack && (
          <button
            onClick={onBack}
            className="px-3 py-1 text-sm rounded border border-neutral-300 bg-white text-neutral-700 hover:bg-gray-50 transition-colors"
          >
            ← Voltar
          </button>
        )}
      </header>

      <GenderExamples
        showInLessonContext={showInLessonContext}
        onSelectItem={() => {}}
      />

      {/* How to use */}
      <div className="rounded-lg border border-neutral-200/60 bg-white p-4">
        <h2 className="text-lg font-semibold text-neutral-900 mb-2 font-serif">
          Como usar
        </h2>
        <ul className="text-sm text-neutral-700 space-y-2">
          <li>• Os artigos <strong>der</strong>, <strong>die</strong>, <strong>das</strong> são mostrados com cores diferentes</li>
          <li>• Use as cores como memória visual para lembrar o gênero das palavras</li>
          <li>• Plural usa <strong>die</strong> (mesmo artigo da feminino) com cor âmbar</li>
          <li>• Profissões têm formas diferentes para cada gênero (Student/Studentin)</li>
        </ul>
      </div>
    </section>
  );
}