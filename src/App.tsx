import { useState, useEffect } from 'react';
import { VoiceSelector } from './components/audio/VoiceSelector';
import { LessonScreen } from './components/lesson/LessonScreen';
import { ProgressDashboard } from './components/progress/ProgressDashboard';
import { PronunciationLabRoutes } from './modules/pronunciation/components/PronunciationLabRoutes';
import { lessons } from './data/lessons';
import { audioPlayer } from './utils/audioPlayer';

// Hash-based routing for GitHub Pages
type Route = {
  section: 'lessons' | 'progress' | 'pronunciation';
  subsection?: 'home' | 'phonemes' | 'exercises' | 'record' | 'progress' | 'units' | 'lessons' | 'phoneme' | 'lesson' | 'review';
  id?: string;
};

export default function App() {
  const [route, setRoute] = useState<Route>({ section: 'lessons' });
  const [lessonId, setLessonId] = useState(lessons[0].lessonId);
  const lesson = lessons.find((l) => l.lessonId === lessonId) ?? lessons[0];

  // Handle hash-based navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1); // Remove #
      if (hash.startsWith('/')) {
        const path = hash.slice(1); // Remove leading /
        const segments = path.split('/').filter(Boolean);

        if (segments[0] === 'lessons' || segments.length === 0) {
          setRoute({ section: 'lessons' });
        } else if (segments[0] === 'progress') {
          setRoute({ section: 'progress' });
        } else if (segments[0] === 'pronunciation') {
          const subsection = segments[1] as Route['subsection'] || 'home';
          setRoute({ section: 'pronunciation', subsection });
        }
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (newRoute: Route) => {
    const path = newRoute.section === 'lessons'
      ? '/#/lessons'
      : newRoute.section === 'progress'
      ? '/#/progress'
      : `/#/pronunciation/${newRoute.subsection || 'home'}`;

    window.location.hash = path;
    setRoute(newRoute);
  };

  return (
    <main className='min-h-screen pb-12 font-sans selection:bg-emerald-100 selection:text-emerald-900'>
      <header className='pt-8 pb-4 text-center border-b border-neutral-200/60 mb-6'>
        <p className='text-3xl font-serif font-bold tracking-tight text-neutral-900'>
          Deutsch<span className='text-[var(--color-brand)] font-sans'>Soul</span>
        </p>
        <p className='text-xs uppercase tracking-widest text-[var(--color-text-sub)] mt-1'>
          Alemão prático para falantes de português
        </p>
      </header>
      <div className='mx-auto max-w-[600px] space-y-4 px-4'>
        <nav className='flex items-center justify-between gap-3 pb-3 border-b border-neutral-200/60'>
          {route.section === 'lessons' && (
            <>
              <select
                aria-label='Lição'
                value={lesson.lessonId}
                onChange={(e) => {
                  audioPlayer.stop();
                  setLessonId(e.target.value);
                }}
                className='min-w-0 rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-800 shadow-sm focus:border-emerald-700 focus:outline-none'>
                {lessons.map((l) => (
                  <option key={l.lessonId} value={l.lessonId}>
                    {l.lessonId} · {l.title}
                  </option>
                ))}
              </select>
              <button
                onClick={() => navigateTo({ section: 'progress' })}
                className='shrink-0 text-sm font-medium text-[var(--color-action)] hover:underline'>
                Ver progresso
              </button>
            </>
          )}

          {route.section === 'progress' && (
            <>
              <span className='text-sm text-neutral-600 dark:text-neutral-300'>Progresso</span>
              <button
                onClick={() => navigateTo({ section: 'lessons' })}
                className='shrink-0 text-sm font-medium text-[var(--color-action)] hover:underline'>
                ← Voltar à lição
              </button>
            </>
          )}

          {route.section === 'pronunciation' && (
            <>
              <span className='text-sm text-neutral-600 dark:text-neutral-300'>
                Laboratório de Pronúncia
              </span>
              <button
                onClick={() => navigateTo({ section: 'lessons' })}
                className='shrink-0 text-sm font-medium text-[var(--color-action)] hover:underline'>
                ← Voltar
              </button>
            </>
          )}
        </nav>

        {/* Pronunciation Navigation */}
        {route.section === 'pronunciation' && (
          <nav className='flex gap-2 mb-4 overflow-x-auto'>
            {[
              { id: 'home', label: 'Início' },
              { id: 'phonemes', label: 'Fonemas' },
              { id: 'exercises', label: 'Exercícios' },
              { id: 'record', label: 'Gravar' },
              { id: 'progress', label: 'Progresso' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo({ section: 'pronunciation', subsection: item.id as any })}
                className={`px-3 py-1 text-sm rounded-full border transition-colors ${
                  route.subsection === item.id
                    ? 'bg-blue-500 text-white border-blue-500'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </div>

      <div className='mx-auto max-w-[600px] px-4'>
        {route.section === 'lessons' && (
          <LessonScreen key={lesson.lessonId} lesson={lesson} />
        )}

        {route.section === 'progress' && (
          <ProgressDashboard />
        )}

        {route.section === 'pronunciation' && (
          <PronunciationLabRoutes activeTab={(route.subsection as any) || 'home'} onTabChange={navigateTo} />
        )}
      </div>
    </main>
  );
}