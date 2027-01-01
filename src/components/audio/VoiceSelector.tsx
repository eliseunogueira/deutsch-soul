import { useEffect, useState } from 'react';
import { useVoiceStore } from '../../store/voiceStore';

export function VoiceSelector() {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const { voiceName, setVoiceName } = useVoiceStore();

  useEffect(() => {
    if (!('speechSynthesis' in window)) return;
    const load = () =>
      setVoices(window.speechSynthesis.getVoices().filter((v) => v.lang.startsWith('de')));
    load();
    window.speechSynthesis.addEventListener('voiceschanged', load);
    return () => window.speechSynthesis.removeEventListener('voiceschanged', load);
  }, []);

  if (voices.length === 0) {
    return (
      <p className="text-xs text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-900/20 px-3 py-2 rounded-lg">
        Nenhuma voz alemã encontrada neste aparelho.
      </p>
    );
  }

  return (
    <div className="w-full">
      <label className="block text-xs font-medium text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] mb-2">
        Voz
      </label>
      <select
        value={voices.some((v) => v.name === voiceName) ? voiceName : ''}
        onChange={(e) => setVoiceName(e.target.value)}
        className="w-full rounded-xl border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 px-3 py-2 text-sm text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] focus:border-[var(--color-brand)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-light)] transition-colors duration-150"
        aria-label="Selecionar voz de síntese de fala alemã"
      >
        <option value="">Automática</option>
        {voices.map((v, index) => (
          <option key={index} value={v.name}>
            {v.name} ({v.localService ? 'local' : 'online'})
          </option>
        ))}
      </select>
    </div>
  );
}