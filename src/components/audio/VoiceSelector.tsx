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
    return <p className='text-xs text-amber-700'>Nenhuma voz alemã encontrada neste aparelho.</p>;
  }

  return (
    <label className='block text-xs font-medium'>
      Voz
      <select
        value={voices.some((v) => v.name === voiceName) ? voiceName : ''}
        onChange={(e) => setVoiceName(e.target.value)}
        className='mt-1 w-full rounded-md border bg-white px-3 py-2 text-sm'>
        <option value=''>Automática</option>
        {voices.map((v, index) => (
          <option key={index} value={v.name}>
            {v.name} ({v.localService ? 'local' : 'online'})
          </option>
        ))}
      </select>
    </label>
  );
}
