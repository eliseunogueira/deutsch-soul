/**
 * RecordingPanel Component
 * Audio recording interface with playback controls
 */

import { useState, useRef, useEffect } from 'react';
import { useRecording } from '../hooks/useRecording';
import { useAudioPlayback } from '../hooks/useAudioPlayback';

interface RecordingPanelProps {
  onRecordingComplete?: (result: { blob: Blob; url: string; duration: number }) => void;
  showPlayback?: boolean;
  maxDuration?: number;
}

export const RecordingPanel: React.FC<RecordingPanelProps> = ({
  onRecordingComplete,
  showPlayback = true,
  maxDuration = 60
}) => {
  const recording = useRecording();
  const audio = useAudioPlayback();
  const [displayTime, setDisplayTime] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (recording.isRecording) {
      timerRef.current = setInterval(() => {
        setDisplayTime(prev => prev + 0.1);
      }, 100);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
      setDisplayTime(recording.duration);
    }

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [recording.isRecording, recording.duration]);

  const handleStart = async () => {
    if (!recording.canRecord) {
      alert('Seu navegador não suporta gravação de áudio');
      return;
    }
    await recording.start();
  };

  const handleStop = async () => {
    const result = await recording.stop();
    if (result.success && result.blob && result.url) {
      onRecordingComplete?.({
        blob: result.blob,
        url: result.url,
        duration: result.duration ?? 0
      });
    }
  };

  const handleCancel = () => {
    recording.cancel();
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderProgress = () => {
    if (!recording.isRecording) return null;

    const progress = (displayTime / maxDuration) * 100;
    const remaining = maxDuration - displayTime;

    return (
      <div className="mt-4">
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden">
          <div
            className="h-full bg-red-500 transition-all duration-100"
            style={{ width: `${progress < 100 ? progress : 100}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1">
          <span>{formatTime(displayTime)}</span>
          {remaining > 0 && <span className="opacity-50">00:{Math.ceil(remaining).toString().padStart(2, '0')}</span>}
        </div>
      </div>
    );
  };

  const handlePlayback = () => {
    if (recording.audioBlob) {
      const url = URL.createObjectURL(recording.audioBlob);
      const audioEl = new Audio(url);
      audioEl.play();
      audioEl.onended = () => URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
          Gravação de Pronúncia
        </h3>
        <p className="text-gray-600 dark:text-gray-300">
          Fale em alemão para praticar a pronúncia
        </p>
      </div>

      {!recording.isRecording ? (
        <div className="space-y-4">
          <button
            onClick={handleStart}
            disabled={recording.error !== null}
            className="w-full py-4 px-6 bg-blue-500 text-white rounded-full font-semibold text-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {recording.canRecord ? '🎤 Começar gravação' : 'Gravação não suportada'}
          </button>

          {recording.error && (
            <div className="p-3 bg-red-50 dark:bg-red-900 rounded-lg">
              <p className="text-red-700 dark:text-red-200 text-sm">{recording.error}</p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-center">
            <button
              onClick={handleStop}
              className="w-16 h-16 bg-red-500 text-white rounded-full flex items-center justify-center mx-auto hover:bg-red-600 transition-colors"
            >
              ❚❚
            </button>
          </div>

          {renderProgress()}

          <div className="flex gap-3">
            <button
              onClick={handleCancel}
              className="flex-1 py-2 px-4 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-full font-medium hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleStop}
              className="flex-1 py-2 px-4 bg-green-500 text-white rounded-full font-medium hover:bg-green-600 transition-colors"
            >
              Salvar
            </button>
          </div>
        </div>
      )}

      {showPlayback && recording.audioURL && (
        <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-gray-600 dark:text-gray-300">Áudio gravado:</span>
            <button
              onClick={handlePlayback}
              className="p-1 rounded-full bg-blue-100 dark:bg-blue-900 hover:bg-blue-200 dark:hover:bg-blue-800"
            >
              <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                <polygon points="6,4 6,20 20,12" />
              </svg>
            </button>
          </div>
          <audio
            src={recording.audioURL}
            className="w-full"
            onEnded={() => {}}
          />
        </div>
      )}
    </div>
  );
};