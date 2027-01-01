/**
 * RecordingExercise Component
 * Interactive phoneme pronunciation recording and analysis
 */

import { useState, useEffect } from 'react';
import type { Phoneme } from '../types/phoneme';
import { useAudioPlayback } from '../hooks/useAudioPlayback';
import { useRecording } from '../hooks/useRecording';
import { usePronunciationProgress } from '../hooks/usePronunciationProgress';

interface RecordingExerciseProps {
  phoneme: Phoneme;
  onComplete?: (score: number, transcript?: string) => void;
  onBack?: () => void;
}

export function RecordingExercise({ phoneme, onBack, onComplete }: RecordingExerciseProps) {
  const [analysisResult, setAnalysisResult] = useState<{
    score: number;
    confidence: number;
    feedback: string;
  } | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const { play, stop: stopPlayback, isPlaying } = useAudioPlayback();
  const recording = useRecording();

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (recording.isRecording) {
        recording.stop();
      }
    };
  }, [recording.isRecording]);

  const handlePlayReference = async () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }
    const audioId = phoneme.examples[0]?.audioId || `phoneme-${phoneme.id}`;
    try {
      await play(audioId);
    } catch (error) {
      console.error('Error playing audio:', error);
    }
  };

  const startRecording = async () => {
    try {
      await recording.start();
      setRecordingTime(0);
      setAnalysisResult(null);
      setShowSuccess(false);

      // Start timer
      const interval = setInterval(() => {
        if (!recording.isRecording) {
          clearInterval(interval);
          return;
        }
        setRecordingTime(prev => prev + 0.1);
      }, 100);
    } catch (error) {
      console.error('Error accessing microphone:', error);
    }
  };

  const stopRecording = async () => {
    if (recording.isRecording) {
      const result = await recording.stop();
      if (result.success && result.blob) {
        analyzePronunciation(result.blob);
      }
    }
  };

  const analyzePronunciation = async (blob: Blob) => {
    try {
      // Use the recording hook to analyze pronunciation
      const score = await recording.analyzePronunciation(phoneme.id);

      const feedback = score > 0.85
        ? 'Excelente! Sua pronúncia está muito próxima da original.'
        : score > 0.7
          ? 'Muito bom! Pequenos ajustes na articulação ajudariam.'
          : score > 0.5
            ? 'Preciso de mais prática. Tente focar no som específico.'
            : 'Foi difícil perceber. Tente falar mais claro e com atenção ao detalhe.';

      setAnalysisResult({
        score: Math.round(score * 100),
        confidence: score,
        feedback
      });

      setShowSuccess(true);
      onComplete?.(Math.round(score * 100));
    } catch (error) {
      console.error('Analysis error:', error);
      setAnalysisResult({
        score: 0,
        confidence: 0,
        feedback: 'Não foi possível analisar a pronúncia. Tente novamente.'
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <button
          onClick={onBack}
          className="text-sm text-[var(--color-action)] hover:underline"
        >
          ← Voltar aos fonemas
        </button>
        <h2 className="text-xl font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">
          Pratique a pronúncia
        </h2>
      </div>

      {/* Phoneme Display */}
      <div className="bg-white dark:bg-neutral-900 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 p-6">
        <div className="text-center">
          <div className="text-4xl font-mono font-bold text-[var(--color-brand)] dark:text-[var(--color-brand-light)] mb-2">
            {phoneme.ipa.replace(/\//g, '')}
          </div>
          {phoneme.germanSpelling && (
            <div className="text-lg text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)]">
              &quot;{phoneme.germanSpelling}&quot;
            </div>
          )}
        </div>
      </div>

      {/* Reference Audio */}
      <div className="bg-white dark:bg-neutral-900 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 p-4 sm:p-6">
        <h3 className="text-lg font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-4">
          Ouça a referência
        </h3>
        <div className="flex gap-3">
          <button
            onClick={handlePlayReference}
            className="flex-1 flex items-center justify-center rounded-xl border-2 border-[var(--color-brand)] bg-white dark:bg-neutral-900 px-4 py-3 text-sm font-medium text-[var(--color-brand)] hover:bg-[var(--color-brand-light)] dark:hover:bg-[var(--color-brand-light)] transition-colors duration-150"
          >
            {isPlaying ? 'Parar' : '▶ Ouvir referência'}
          </button>
          <button
            onClick={handlePlayReference}
            className="px-4 py-3 text-sm text-[var(--color-action)] hover:underline"
          >
            Repetir
          </button>
        </div>
      </div>

      {/* Recording Section */}
      <div className="bg-white dark:bg-neutral-900 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 p-4 sm:p-6">
        <h3 className="text-lg font-serif font-bold text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] mb-4">
          Grave a sua pronúncia
        </h3>

        <div className="text-center mb-6">
          <div className="text-sm text-[var(--color-text-secondary)] dark:text-[var(--color-text-disabled)] mb-2">
            {recording.isRecording
              ? `Gravando... ${recordingTime.toFixed(1)}s`
              : 'Clique no botão abaixo para gravar sua pronúncia do fonema'}
          </div>

          {/* Recording Indicator */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <button
              onClick={recording.isRecording ? recording.stop : startRecording}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 ${
                recording.isRecording
                  ? 'bg-red-500 animate-pulse'
                  : 'bg-red-600 hover:scale-105'
              } text-white shadow-lg`}
            >
              {recording.isRecording ? '■' : '●'}
            </button>
            <div className="text-sm">
              <span className="font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">
                {recording.isRecording ? 'Parar gravação' : 'Gravar'}
              </span>
            </div>
          </div>

          {/* Recorded Audio */}
          {recording.audioURL && !recording.isRecording && (
            <div className="mb-4">
              <audio
                controls
                className="w-full rounded-lg"
                src={recording.audioURL}
              />
            </div>
          )}

          {/* Recording Error */}
          {recording.error && (
            <div className="text-sm text-red-500 mb-2">
              {recording.error}
            </div>
          )}
        </div>
      </div>

      {/* Results */}
      {analysisResult && (
        <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border-2 border-emerald-200 dark:border-emerald-800 p-4 sm:p-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-700 dark:text-emerald-400 mb-2">
              {analysisResult.score}%
            </div>
            <p className="text-sm text-emerald-800 dark:text-emerald-300">
              {analysisResult.feedback}
            </p>
          </div>
        </div>
      )}

      {/* Success Animation */}
      {showSuccess && analysisResult && (
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500 text-white text-2xl font-bold animate-bounce">
            ✓
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => {
            setRecordingTime(0);
            setAnalysisResult(null);
            recording.cancel();
          }}
          className="flex-1 px-4 py-3 rounded-xl border-2 border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-sm font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)] hover:shadow-md transition-all duration-150"
        >
          Reiniciar
        </button>
        <button
          onClick={onBack}
          className="flex-1 px-4 py-3 rounded-xl border-2 border-[var(--color-brand)] bg-[var(--color-brand)] text-white text-sm font-medium hover:bg-[var(--color-brand-dark)] transition-colors duration-150"
        >
          Próximo fonema
        </button>
      </div>
    </div>
  );
}