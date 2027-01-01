import { useState, useEffect } from 'react';
import { VoiceSelector } from './components/audio/VoiceSelector';
import { LessonScreen } from './components/lesson/LessonScreen';
import { ProgressDashboard } from './components/progress/ProgressDashboard';
import { PronunciationLabRoutes } from './modules/pronunciation/components/PronunciationLabRoutes';
import { lessons } from './data/lessons';
import { audioPlayer } from './utils/audioPlayer';
import { Home } from './pages/Home';

// Hash-based routing for GitHub Pages
type Route = {
  section: 'home' | 'lessons' | 'progress' | 'pronunciation';
  subsection?: 'home' | 'phonemes' | 'exercises' | 'record' | 'progress' | 'units' | 'lessons' | 'phoneme' | 'lesson' | 'review';
  id?: string;
};

export default function App() {
  const [route, setRoute] = useState<Route>({ section: 'home' });
  const [lessonId, setLessonId] = useState(lessons[0].lessonId);
  const lesson = lessons.find((l) => l.lessonId === lessonId) ?? lessons[0];

  // Handle hash-based navigation
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.slice(1); // Remove #

      if (hash === '' || hash === '/') {
        setRoute({ section: 'home' });
        return;
      }

      const segments = hash.split('/').filter(Boolean);

      if (segments[0] === 'lessons') {
        setRoute({ section: 'lessons' });
      } else if (segments[0] === 'progress') {
        setRoute({ section: 'progress' });
      } else if (segments[0] === 'pronunciation') {
        const subsection = segments[1] as Route['subsection'] || 'home';
        setRoute({ section: 'pronunciation', subsection });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (newRoute: Route) => {
    let path = '';

    switch (newRoute.section) {
      case 'home':
        path = '/';
        break;
      case 'lessons':
        path = '/lessons';
        break;
      case 'progress':
        path = '/progress';
        break;
      case 'pronunciation':
        path = `/pronunciation/${newRoute.subsection || 'home'}`;
        break;
      default:
        path = '/';
    }

    window.location.hash = path;
    setRoute(newRoute);
  };

  // Handler for selecting a lesson
  const handleLessonSelect = (id?: string) => {
    if (id) {
      setLessonId(id);
    }
    navigateTo({ section: 'lessons' });
  };

  return (
    <main className="min-h-screen pb-12 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Background gradient for premium feel */}
      <div className="fixed inset-0 -z-10 bg-gradient-to-br from-[var(--color-canvas)] via-white to-[var(--color-surface-elevated)] dark:from-[var(--color-canvas)] dark:via-[var(--color-surface)] dark:to-[var(--color-surface-elevated)]" />

      <div className="mx-auto max-w-[600px] space-y-4 px-4">
        {/* Navigation - only show when not on home */}
        {route.section !== 'home' && (
          <nav className="sticky top-4 z-10 rounded-xl border-2 border-neutral-200/60 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 backdrop-blur-sm px-4 py-3 mb-6 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              {route.section === 'lessons' && (
                <>
                  <select
                    aria-label="Lição"
                    value={lesson.lessonId}
                    onChange={(e) => {
                      audioPlayer.stop();
                      setLessonId(e.target.value);
                    }}
                    className="min-w-0 rounded-lg border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-2 text-sm text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] shadow-sm focus:border-[var(--color-brand)] focus:outline-none transition-colors duration-150"
                  >
                    {lessons.map((l) => (
                      <option key={l.lessonId} value={l.lessonId}>
                        {l.lessonId} · {l.title}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={() => navigateTo({ section: 'progress' })}
                    className="shrink-0 text-sm font-medium text-[var(--color-action)] hover:underline dark:text-[var(--color-brand-light)] dark:hover:text-[var(--color-brand)] transition-colors"
                  >
                    Ver progresso
                  </button>
                </>
              )}

              {route.section === 'progress' && (
                <>
                  <span className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">Progresso</span>
                  <button
                    onClick={() => navigateTo({ section: 'home' })}
                    className="shrink-0 text-sm font-medium text-[var(--color-action)] hover:underline dark:text-[var(--color-brand-light)] dark:hover:text-[var(--color-brand)] transition-colors"
                  >
                    ← Início
                  </button>
                </>
              )}

              {route.section === 'pronunciation' && (
                <>
                  <span className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
                    Laboratório de Pronúncia
                  </span>
                  <button
                    onClick={() => navigateTo({ section: 'home' })}
                    className="shrink-0 text-sm font-medium text-[var(--color-action)] hover:underline dark:text-[var(--color-brand-light)] dark:hover:text-[var(--color-brand)] transition-colors"
                  >
                    ← Início
                  </button>
                </>
              )}
            </div>
          </nav>
        )}

        {/* Pronunciation Navigation */}
        {route.section === 'pronunciation' && (
          <nav className="flex gap-2 mb-4 overflow-x-auto">
            {[{
              id: 'home', label: 'Início' },
              { id: 'phonemes', label: 'Fonemas' },
              { id: 'exercises', label: 'Exercícios' },
              { id: 'record', label: 'Gravar' },
              { id: 'progress', label: 'Progresso' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => navigateTo({ section: 'pronunciation', subsection: item.id as any })}
                className={`px-3 py-1 text-sm rounded-full border transition-all duration-150 ${
                  route.subsection === item.id
                    ? 'bg-[var(--color-brand)] text-white border-[var(--color-brand)] shadow-md'
                    : 'bg-white dark:bg-neutral-900 text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}

        {/* Show Home page when on home route */}
        {route.section === 'home' && (
          <Home />
        )}

        {route.section === 'lessons' && (
          <LessonScreen
            key={lesson.lessonId}
            lesson={lesson}
            onBack={() => navigateTo({ section: 'home' })}
          />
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