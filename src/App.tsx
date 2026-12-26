import { useState, useEffect } from 'react';
import { lesson01 } from './data/lessons/lesson01';
import { useVoiceCheck } from './utils/useVoiceCheck';
import { VoiceSelector } from './components/audio/VoiceSelector';

function App() {
  const { voices, isPremiumVoiceAvailable, isLoading } = useVoiceCheck();
  const [currentItemIndex, setCurrentItemIndex] = useState(0);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const currentItem = lesson01.items[currentItemIndex];

  useEffect(() => {
    if (voices.length > 0 && !selectedVoice) {
      const premiumVoice = voices.find(
          v => v.name.includes('Natural') || v.name.includes('Microsoft')
      );
      setSelectedVoice(premiumVoice || voices[0]);
    }
  }, [voices, selectedVoice]);

  const speakGerman = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(currentItem.german);
      utterance.lang = 'de-DE';
      if (selectedVoice) utterance.voice = selectedVoice;
      setTimeout(() => window.speechSynthesis.speak(utterance), 100);
    }
  };

  return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-2xl mx-auto">

          {/* Header */}
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-soul-black tracking-tight mb-2">
              Deutsch<span className="text-soul-red">Soul</span>
            </h1>
            <p className="text-soul-gray-600">
              Aula 1: {lesson01.title}
            </p>
            <div className="mt-2 inline-block">
            <span className="badge bg-soul-gray-100 text-soul-gray-700">
              {lesson01.level}
            </span>
            </div>
          </header>

          {/* Aviso de Voz */}
          {!isLoading && !isPremiumVoiceAvailable && (
              <div className="bg-amber-50 border border-amber-200 text-amber-900 rounded-xl p-4 mb-6 flex gap-3">
                <span className="text-xl">⚠️</span>
                <div className="text-sm">
                  <strong className="block mb-1">Atenção:</strong>
                  Para a melhor experiência com vozes naturais, use o{' '}
                  <strong>Microsoft Edge</strong> ou <strong>Google Chrome</strong>.
                </div>
              </div>
          )}

          {/* Seletor de Voz */}
          {!isLoading && voices.length > 0 && (
              <div className="mb-6">
                <VoiceSelector
                    voices={voices}
                    selectedVoice={selectedVoice}
                    onVoiceChange={setSelectedVoice}
                />
              </div>
          )}

          {/* Card Principal da Lição */}
          <main className="card">
            {/* Frase em Alemão */}
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-soul-red mb-4 leading-tight">
                {currentItem.german}
              </h2>
              <button onClick={speakGerman} className="btn-audio">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
                Ouvir Pronúncia
              </button>
            </div>

            {/* Detalhes */}
            <div className="space-y-4 border-t border-soul-gray-100 pt-6">
              <div>
              <span className="text-xs font-semibold text-soul-gray-500 uppercase tracking-wide">
                Tradução
              </span>
                <p className="text-soul-gray-900 mt-1">{currentItem.portuguese}</p>
              </div>

              <div>
              <span className="text-xs font-semibold text-soul-gray-500 uppercase tracking-wide">
                Pronúncia Aproximada (BR)
              </span>
                <p className="text-soul-gray-700 italic mt-1">
                  {currentItem.pronunciationApproximation}
                </p>
              </div>

              {currentItem.ipa && (
                  <div>
                <span className="text-xs font-semibold text-soul-gray-500 uppercase tracking-wide">
                  IPA
                </span>
                    <p className="text-soul-gray-700 font-mono text-sm mt-1">
                      {currentItem.ipa}
                    </p>
                  </div>
              )}

              <div>
              <span className="text-xs font-semibold text-soul-gray-500 uppercase tracking-wide">
                Contexto
              </span>
                <p className="text-soul-gray-700 mt-1">{currentItem.context}</p>
              </div>

              {currentItem.vocabularyNotes && (
                  <div className="bg-soul-gray-50 rounded-lg p-4 border border-soul-gray-100">
                <span className="text-xs font-semibold text-soul-gray-500 uppercase tracking-wide">
                  📚 Vocabulário
                </span>
                    <p className="text-soul-gray-700 text-sm mt-1">
                      {currentItem.vocabularyNotes}
                    </p>
                  </div>
              )}

              {currentItem.grammarNotes && (
                  <div className="bg-soul-gray-50 rounded-lg p-4 border border-soul-gray-100">
                <span className="text-xs font-semibold text-soul-gray-500 uppercase tracking-wide">
                  ✏️ Gramática
                </span>
                    <p className="text-soul-gray-700 text-sm mt-1">
                      {currentItem.grammarNotes}
                    </p>
                  </div>
              )}
            </div>

            {/* Navegação */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-soul-gray-100">
              <button
                  onClick={() => setCurrentItemIndex(i => Math.max(0, i - 1))}
                  disabled={currentItemIndex === 0}
                  className="btn-secondary"
              >
                ← Anterior
              </button>

              <span className="text-soul-gray-500 font-medium">
              {currentItemIndex + 1} / {lesson01.items.length}
            </span>

              <button
                  onClick={() => setCurrentItemIndex(i => Math.min(lesson01.items.length - 1, i + 1))}
                  disabled={currentItemIndex === lesson01.items.length - 1}
                  className="btn-secondary"
              >
                Próximo →
              </button>
            </div>
          </main>

          {/* Footer */}
          <footer className="text-center mt-8 text-sm text-soul-gray-500">
            <p>Objetivo: {lesson01.objective}</p>
          </footer>
        </div>
      </div>
  );
}

export default App;