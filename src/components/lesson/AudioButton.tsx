import { useState } from 'react';
import type { LearningItem } from '../../types/lesson';
import { audioPlayer } from '../../utils/audioPlayer';

export function AudioButton({ item }: { item: LearningItem }) {
  const [status, setStatus] = useState<'idle' | 'playing' | 'error'>('idle');

  async function handleClick() {
    setStatus('playing');
    try {
      await audioPlayer.play(item);
      setStatus('idle');
    } catch {
      setStatus('error');
    }
  }

  return (
    <div>
      <button
        onClick={handleClick}
        aria-label={`Ouvir pronúncia de ${item.german}`}
        aria-pressed={status === 'playing'}
        className="inline-flex items-center justify-center rounded-xl border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] hover:border-[var(--color-brand)] hover:bg-[var(--color-brand-light)] dark:hover:bg-[var(--color-brand-light)] transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)] focus:ring-offset-0"
      >
        {status === 'playing' ? 'Tocando...' : '🔊 Ouvir'}
      </button>
      {status === 'error' && (
        <p className="mt-2 text-xs text-[var(--color-error)] dark:text-[var(--color-error-dark)]" role="alert">
          Áudio indisponível neste navegador. Use o texto como apoio.
        </p>
      )}
    </div>
  );
}