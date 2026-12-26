
import { useState, useEffect } from 'react';
import { getAllLessons } from './data/lessons';
import { audioService } from './utils/audioService'; // Importa a instância
import { ExerciseRenderer } from './components/exercises/ExerciseRenderer';
import { useLearningStore } from './store/learningStore';

function App() {
  const lessons = getAllLessons();
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);
  const [selectedVoice, setSelectedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [showExercises, setShowExercises] = useState(false);

  const { markLessonComplete, markExerciseComplete, completedExercises } = useLearningStore();
  const currentLesson = lessons[currentLessonIndex];

  useEffect(() => {
    // Usa o callback para aguardar as vozes carregarem
    audioService.onVoicesLoaded(() => {
      const loadedVoices = audioService.getVoices();
      setVoices(loadedVoices);

      // Seleciona a melhor voz disponível
      const premium = loadedVoices.find(v =>
          v.name.includes('Natural') ||
          v.name.includes('Microsoft') ||
          v.name.includes('Google')
      );
      setSelectedVoice(premium || loadedVoices[0] || null);
    });
  }, []);

  const speak = (text: string) => {
    audioService.speak(text, selectedVoice);
  };


  const handleExerciseComplete = (exerciseId: string, isCorrect: boolean) => {
    if (isCorrect) {
      markExerciseComplete(exerciseId);
    }
  };

  const allExercisesCompleted = currentLesson.exercises.every(ex =>
      completedExercises.includes(ex.id)
  );

  return (
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-2xl mx-auto">

          {/* Header */}
          <header className="text-center mb-8">
            <h1 className="text-4xl font-bold text-soul-black tracking-tight mb-2">
              Deutsch<span className="text-soul-red">Soul</span>
            </h1>
            <p className="text-soul-gray-600 mb-2">
              Aula {currentLessonIndex + 1}: {currentLesson.title}
            </p>
            <span className="badge bg-soul-gray-100 text-soul-gray-700">
            {currentLesson.level}
          </span>
          </header>

          {/* Seletor de Voz Simplificado */}
          {voices.length > 0 && (
              <div className="mb-6">
                <select
                    value={selectedVoice?.name || ''}
                    onChange={(e) => {
                      const voice = voices.find(v => v.name === e.target.value);
                      setSelectedVoice(voice || null);
                    }}
                    className="w-full bg-white border-2 border-soul-gray-200 rounded-xl px-4 py-3 text-sm font-medium focus:border-soul-red outline-none"
                >
                  {voices.map((voice, idx) => (
                      <option key={idx} value={voice.name}>
                        {voice.name} {voice.localService ? '(💻 Local)' : '(☁️ Online)'}
                      </option>
                  ))}
                </select>
              </div>
          )}

          {/* Conteúdo da Lição */}
          <main className="space-y-6">
            {!showExercises ? (
                <div className="card">
                  <div className="mb-6">
                    <h2 className="text-3xl font-bold text-soul-red mb-4 leading-tight">
                      {currentLesson.items[0].german}
                    </h2>
                    <button onClick={() => speak(currentLesson.items[0].german)} className="btn-audio">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                      </svg>
                      Ouvir Pronúncia
                    </button>
                  </div>

                  <div className="space-y-4 border-t border-soul-gray-100 pt-6">
                    <div>
                      <span className="text-xs font-semibold text-soul-gray-500 uppercase tracking-wide">Tradução</span>
                      <p className="text-soul-gray-900 mt-1">{currentLesson.items[0].portuguese}</p>
                    </div>
                    <div>
                      <span className="text-xs font-semibold text-soul-gray-500 uppercase tracking-wide">Pronúncia Aproximada</span>
                      <p className="text-soul-gray-700 italic mt-1">{currentLesson.items[0].pronunciationApproximation}</p>
                    </div>
                    <div className="bg-soul-gray-50 rounded-lg p-4 border border-soul-gray-100">
                      <span className="text-xs font-semibold text-soul-gray-500 uppercase tracking-wide">📚 Contexto & Gramática</span>
                      <p className="text-soul-gray-700 text-sm mt-1">{currentLesson.items[0].context}</p>
                      {currentLesson.items[0].grammarNotes && (
                          <p className="text-soul-gray-600 text-sm mt-2">{currentLesson.items[0].grammarNotes}</p>
                      )}
                    </div>
                  </div>

                  <button
                      onClick={() => setShowExercises(true)}
                      className="btn-primary w-full mt-8"
                  >
                    Ir para os Exercícios →
                  </button>
                </div>
            ) : (
                <div className="space-y-6">
                  {currentLesson.exercises.map((exercise) => (
                      <ExerciseRenderer
                          key={exercise.id}
                          exercise={exercise}
                          onComplete={(isCorrect) => handleExerciseComplete(exercise.id, isCorrect)}
                      />
                  ))}

                  <div className="card text-center">
                    {allExercisesCompleted ? (
                        <div>
                          <h3 className="text-2xl font-bold text-green-600 mb-2">🎉 Lição Concluída!</h3>
                          <p className="text-soul-gray-600 mb-6">Você dominou os cumprimentos básicos.</p>
                          <button
                              onClick={() => {
                                markLessonComplete(currentLesson.id);
                                setShowExercises(false);
                              }}
                              className="btn-primary"
                          >
                            Revisar Lição
                          </button>
                        </div>
                    ) : (
                        <p className="text-soul-gray-600">Complete todos os exercícios para finalizar a lição.</p>
                    )}
                  </div>
                </div>
            )}
          </main>

          <footer className="text-center mt-12 text-sm text-soul-gray-500">
            <p>Objetivo: {currentLesson.objective}</p>
          </footer>
        </div>
      </div>
  );
}

export default App;