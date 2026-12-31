import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface VoiceState {
  voiceName: string; // '' = automática
  setVoiceName: (voiceName: string) => void;
}

export const useVoiceStore = create<VoiceState>()(
  persist((set) => ({ voiceName: '', setVoiceName: (voiceName) => set({ voiceName }) }), {
    name: 'deutsch-soul-voice',
  }),
);
