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
    <main className='min-h-screen pb-8'>
      <header className='pt-6 text-center'>
        <p className='text-3xl font-bold tracking-tight'>
          Deutsch<span className='text-soul-red'>Soul</span>
        </p>
      </header>
      <div className='mx-auto max-w-2xl space-y-3 p-4'>
        <nav className='flex items-center justify-between gap-3'>
          <select
            aria-label='Lição'
            value={lesson.lessonId}
            onChange={(e) => {
              audioPlayer.stop();
              setLessonId(e.target.value);
              setView('lesson');
            }}
            className='min-w-0 rounded-md border bg-white px-3 py-2 text-sm'>
            {lessons.map((l) => (
              <option key={l.lessonId} value={l.lessonId}>
                {l.lessonId} · {l.title}
              </option>
            ))}
          </select>
          <button
            onClick={() => setView(view === 'lesson' ? 'progress' : 'lesson')}
            className='shrink-0 text-sm underline'>
            {view === 'lesson' ? 'Ver progresso' : 'Voltar à lição'}
          </button>
        </nav>
        <VoiceSelector />
      </div>
      {view === 'lesson' ? (
        <LessonScreen key={lesson.lessonId} lesson={lesson} />
      ) : (
        <ProgressDashboard />
      )}
    </main>
  );
}
