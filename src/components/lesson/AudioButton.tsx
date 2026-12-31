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
        className='inline-flex items-center justify-center rounded border border-neutral-300 bg-white px-4 py-2 text-sm font-medium text-neutral-700 hover:border-[var(--color-brand)] hover:bg-[var(--color-brand-light)] transition-colors'
      >
        {status === 'playing' ? 'Tocando...' : '🔊 Ouvir'}
      </button>
      {status === 'error' && (
        <p className='mt-1 text-xs text-[var(--color-error)]' role='alert'>
          Áudio indisponível neste navegador. Use o texto como apoio.
        </p>
      )}
    </div>
  );
}
