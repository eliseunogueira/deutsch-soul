/**
 * RecordingExercise Component
 * Interactive phoneme pronunciation recording and analysis
 */

import { useState, useRef, useEffect } from 'react';
import type { Phoneme } from '../types/phoneme';
import { useAudioPlayback } from '../hooks/useAudioPlayback';
import { usePronunciationProgress } from '../hooks/usePronunciationProgress';

interface RecordingExerciseProps {
  phoneme: Phoneme;
  onComplete?: (score: number, transcript?: string) => void;
  onBack?: () => void;
}

export function RecordingExercise({ phoneme, onComplete, onBack }: RecordingExerciseProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudio, setRecordedAudio] = useState<HTMLAudioElement | null>(null);
  const [analysisResult, setAnalysisResult] = useState<{
    score: number;
    confidence: number;
    feedback: string;
  } | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const { play, stop: stopPlayback, isPlaying } = useAudioPlayback();
  const progress = usePronunciationProgress();

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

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
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        chunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(blob);
        const audio = new Audio(audioUrl);
        setRecordedAudio(audio);
        analyzePronunciation(blob);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);
      setAnalysisResult(null);
      setShowSuccess(false);

      // Start timer
      timerRef.current = setInterval(() => {
        setRecordingTime(prev => prev + 0.1);
      }, 100);
    } catch (error) {
      console.error('Error accessing microphone:', error);
      alert('Preciso da permissão para usar o microfone');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const analyzePronunciation = async (blob: Blob) => {
    // Simulate pronunciation analysis
    // In a real implementation, this would use speech recognition or audio comparison
    const confidence = Math.random() * 0.4 + 0.6; // 0.6 - 1.0

    const feedback = confidence > 0.85
      ? 'Excelente! Sua pronúncia está muito próxima da original.'
      : confidence > 0.7
        ? 'Muito bom! Pequenos ajustes na articulação ajudariam.'
        : confidence > 0.5
          ? 'Preciso de mais prática. Tente focar no som específico.'
          : 'Foi difícil perceber. Tente falar mais claro e com atenção ao detalhe.';

    setAnalysisResult({
      score: Math.round(confidence * 100),
      confidence,
      feedback
    });

    setShowSuccess(true);
    onComplete?.(Math.round(confidence * 100));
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
            onClick={() => {
              // Replay
              handlePlayReference();
            }}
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
            {isRecording
              ? `Gravando... ${recordingTime.toFixed(1)}s`
              : 'Clique no botão abaixo para gravar sua pronúncia do fonema'}
          </div>

          {/* Recording Indicator */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <button
              onClick={isRecording ? stopRecording : startRecording}
              className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-200 ${
                isRecording
                  ? 'bg-red-500 animate-pulse'
                  : 'bg-red-600 hover:scale-105'
              } text-white shadow-lg`}
            >
              {isRecording ? '■' : '●'}
            </button>
            <div className="text-sm">
              <span className="font-medium text-[var(--color-text-main)] dark:text-[var(--color-text-primary)]">
                {isRecording ? 'Parar gravação' : 'Gravar'}
              </span>
            </div>
          </div>
        </div>

        {/* Recorded Audio */}
        {recordedAudio && !isRecording && (
          <div className="mb-4">
            <audio
              controls
              className="w-full rounded-lg"
              src={recordedAudio.src}
            />
          </div>
        )}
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
            setRecordedAudio(null);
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