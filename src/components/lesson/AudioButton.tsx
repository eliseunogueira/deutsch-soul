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
        className='rounded-md border px-4 py-2 text-sm font-medium'
      >
        {status === 'playing' ? 'Tocando...' : '🔊 Ouvir'}
      </button>
      {status === 'error' && (
        <p className='mt-1 text-xs text-red-600' role='alert'>
          Áudio indisponível neste navegador. Use o texto como apoio.
        </p>
      )}
    </div>
  );
}
