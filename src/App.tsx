import { useState } from 'react';
import { VoiceSelector } from './components/audio/VoiceSelector';
import { LessonScreen } from './components/lesson/LessonScreen';
import { ProgressDashboard } from './components/progress/ProgressDashboard';
import { lessons } from './data/lessons';
import { audioPlayer } from './utils/audioPlayer';

export default function App() {
  const [view, setView] = useState<'lesson' | 'progress'>('lesson');
  const [lessonId, setLessonId] = useState(lessons[0].lessonId);
  const lesson = lessons.find((l) => l.lessonId === lessonId) ?? lessons[0];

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
          <select
            aria-label='Lição'
            value={lesson.lessonId}
            onChange={(e) => {
              audioPlayer.stop();
              setLessonId(e.target.value);
              setView('lesson');
            }}
            className='min-w-0 rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm text-neutral-800 shadow-sm focus:border-emerald-700 focus:outline-none'>
            {lessons.map((l) => (
              <option key={l.lessonId} value={l.lessonId}>
                {l.lessonId} · {l.title}
              </option>
            ))}
          </select>
          <button
            onClick={() => setView(view === 'lesson' ? 'progress' : 'lesson')}
            className='shrink-0 text-sm font-medium text-[var(--color-action)] hover:underline'>
            {view === 'lesson' ? 'Ver progresso' : 'Voltar à lição'}
          </button>
        </nav>
        <VoiceSelector />
      </div>
      <div className='mx-auto max-w-[600px] px-4'>
        {view === 'lesson' ? (
          <LessonScreen key={lesson.lessonId} lesson={lesson} />
        ) : (
          <ProgressDashboard />
        )}
      </div>
    </main>
  );
}
