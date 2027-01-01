/**
 * Home Page
 * Main landing page with navigation menu for all sections
 */

import { useLessonProgress } from '../features/learning/useLessonProgress';
import { PronunciationVoiceSelector } from '../modules/pronunciation/components/VoiceSelector';
import { lessons } from '../data/lessons';

interface HomeProps {
  onSelectLesson: (lessonId: string) => void;
  onShowProgress: () => void;
  onShowPronunciationLab: () => void;
}

export function Home({ onSelectLesson, onShowProgress, onShowPronunciationLab }: HomeProps) {
  const { completedLessons } = useLessonProgress();

  return (
    <section className="mx-auto max-w-[600px] space-y-6 p-4">
      <header className="text-center space-y-2">
        <h1 className="text-3xl font-serif font-bold text-neutral-900">
          Deutsch Soul
        </h1>
        <p className="text-lg text-neutral-600 dark:text-neutral-300">
          Alemão prático para falantes de português
        </p>
        <p className="text-sm text-[var(--color-text-sub)]">
          Sua jornada de aprendizagem comesça aqui
        </p>
      </header>

      {/* Quick Start */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-4 font-serif">
          Começar
        </h2>
        <div className="space-y-3">
          <button
            onClick={() => onSelectLesson(completedLessons.length > 0 ? lessons[0].lessonId : 'L01')}
            className="w-full p-4 rounded-lg border border-neutral-200/60 bg-white dark:bg-gray-800 hover:shadow-md transition-shadow text-left"
          >
            <div className="font-medium text-neutral-900 dark:text-neutral-100 mb-1">
              📚 Lições
            </div>
            <div className="text-sm text-neutral-500 dark:text-neutral-400">
              {completedLessons.length > 0
                ? `Continue com novas lições (${completedLessons.length} concluídas)`
                : 'Comece com a Lição 01: Cumprimentos'}
            </div>
          </button>

          <button
            onClick={onShowProgress}
            className="w-full p-4 rounded-lg border border-neutral-200/60 bg-white dark:bg-gray-800 hover:shadow-md transition-shadow text-left"
          >
            <div className="font-medium text-neutral-900 dark:text-neutral-100 mb-1">
              📊 Progresso
            </div>
            <div className="text-sm text-neutral-500 dark:text-neutral-400">
              Acompanhe suas lições e estatísticas
            </div>
          </button>

          <button
            onClick={onShowPronunciationLab}
            className="w-full p-4 rounded-lg border border-neutral-200/60 bg-white dark:bg-gray-800 hover:shadow-md transition-shadow text-left"
          >
            <div className="font-medium text-neutral-900 dark:text-neutral-100 mb-1">
              🔊 Laboratório de Pronúncia
            </div>
            <div className="text-sm text-neutral-500 dark:text-neutral-400">
              Pratique IPA, fonemas e exercícios de áudio
            </div>
          </button>
        </div>
      </div>

      {/* Voice Selector */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
        <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-3 font-serif">
          Configurações de Áudio
        </h2>
        <PronunciationVoiceSelector showLabel={false} />
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2">
          Selecione uma voz alemã para prática de pronúncia
        </p>
      </div>

      {/* Stats Overview */}
      {completedLessons.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
          <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 mb-3 font-serif">
            Seu Progresso
          </h2>
          <div className="text-center">
            <p className="text-3xl font-bold text-[var(--color-brand)]">
              {completedLessons.length}
            </p>
            <p className="text-sm text-[var(--color-text-sub)]">
              lições concluídas
            </p>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="text-center text-xs text-neutral-500 dark:text-neutral-400">
        <p>© 2024 Deutsch Soul - Aprenda alemão de forma prática</p>
      </footer>
    </section>
  );
}