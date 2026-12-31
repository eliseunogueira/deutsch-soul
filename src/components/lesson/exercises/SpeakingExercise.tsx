// src/components/lesson/exercises/SpeakingExercise.tsx
import { useState, useEffect, useRef, useCallback } from 'react';
import type { SpeakingRepeatExercise, SpeakingAnswerExercise, LearningItem } from '../../../../types/lesson';
import { speechRecognizer } from '../../../features/speech/SpeechRecognizer';
import { matchRepeat, matchAnswer, matchPatterns } from '../../../features/speech/speechMatching';
import { AudioButton } from '../AudioButton';

type SpeakingExercise = SpeakingRepeatExercise | SpeakingAnswerExercise;

interface Props {
  exercise: SpeakingExercise;
  items: LearningItem[];
  onSubmitResult: (correct: boolean, userAnswer: string) => void;
  onAdvance: () => void;
}

type RecognitionState = 'idle' | 'listening' | 'processing' | 'result';

export function SpeakingExercise({ exercise, items, onSubmitResult, onAdvance }: Props) {
  const [state, setState] = useState<RecognitionState>('idle');
  const [result, setResult] = useState<{ correct: boolean; transcript: string } | null>(null);
  const [typedInput, setTypedInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [engineName, setEngineName] = useState<string>('');
  const recognizerRef = useRef(speechRecognizer);

  // Get audio item for repeat exercises
  const audioItem = exercise.type === 'speaking_repeat' && exercise.audioItemId
    ? items.find((i) => i.id === exercise.audioItemId)
    : undefined;

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      recognizerRef.current.stop();
    };
  }, []);

  const handleRecognitionResult = useCallback((transcript: string) => {
    let isCorrect = false;

    if (exercise.type === 'speaking_repeat') {
      isCorrect = matchRepeat(exercise.targetText, transcript);
    } else {
      isCorrect = matchAnswer(exercise.expectedKeywords, transcript);
      if (!isCorrect && exercise.acceptablePatterns) {
        // Fallback to pattern matching
        isCorrect = matchPatterns(exercise.acceptablePatterns, transcript);
      }
    }

    setResult({ correct: isCorrect, transcript });
    setState('result');

    // Record the attempt
    onSubmitResult(isCorrect, transcript);
  }, [exercise, onSubmitResult]);

  const handleStartListening = useCallback(async () => {
    setError(null);
    setState('listening');

    try {
      const engine = await recognizerRef.current.getEngine();
      setEngineName(engine.name);

      setState('processing');

      // recognizeOnce returns the final transcript
      const transcript = await recognizerRef.current.recognizeOnce({
        lang: 'de-DE',
        continuous: false,
        interimResults: true,
      });

      handleRecognitionResult(transcript);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erro desconhecido';
      // Don't treat 'no-speech' or 'aborted' as errors - just empty result
      if (message.includes('no-speech') || message.includes('aborted')) {
        handleRecognitionResult('');
      } else {
        setError(message);
        setState('idle');
      }
    }
  }, [handleRecognitionResult]);

  const handleRetry = useCallback(() => {
    setState('idle');
    setResult(null);
    setError(null);
    setTypedInput('');
  }, []);

  const handleTypingSubmit = useCallback(() => {
    let isCorrect = false;

    if (exercise.type === 'speaking_repeat') {
      isCorrect = matchRepeat(exercise.targetText, typedInput);
    } else {
      isCorrect = matchAnswer(exercise.expectedKeywords, typedInput);
      if (!isCorrect && exercise.acceptablePatterns) {
        isCorrect = matchPatterns(exercise.acceptablePatterns, typedInput);
      }
    }

    setResult({ correct: isCorrect, transcript: typedInput });
    setState('result');
    onSubmitResult(isCorrect, typedInput);
  }, [exercise, typedInput, onSubmitResult]);

  const getPromptText = () => {
    if (exercise.type === 'speaking_repeat') {
      return exercise.prompt;
    }
    return exercise.prompt;
  };

  const getTargetText = () => {
    if (exercise.type === 'speaking_repeat') {
      return exercise.targetText;
    }
    return null;
  };

  if (state === 'result' && result) {
    return (
      <div className='space-y-4' role='status' aria-live='polite'>
        <div className={`rounded-lg p-4 ${result.correct ? 'border-green-200 bg-green-50' : 'border-amber-200 bg-amber-50'}`}>
          <div className='flex items-center gap-2 mb-2'>
            <span className='text-xl'>{result.correct ? '✓' : '⚠'}</span>
            <strong className={result.correct ? 'text-green-800' : 'text-amber-800'}>
              {result.correct ? 'Muito bem!' : 'Quase lá'}
            </strong>
          </div>

          <div className='text-sm space-y-1'>
            <p><strong>Você disse:</strong> {result.transcript || '(nada reconhecido)'}</p>
            {exercise.type === 'speaking_repeat' && (
              <p><strong>Esperado:</strong> {exercise.targetText}</p>
            )}
            {exercise.type === 'speaking_answer' && (
              <p><strong>Palavras-chave:</strong> {exercise.expectedKeywords.join(', ')}</p>
            )}
          </div>

          {!result.correct && (
            <p className='text-xs mt-2 opacity-80'>
              Tente novamente ou use a opção de digitação abaixo.
            </p>
          )}
        </div>

        <div className='flex gap-2'>
          {!result.correct && (
            <button
              onClick={handleRetry}
              className='flex-1 rounded-md border border-amber-300 bg-white px-4 py-2 text-sm font-medium text-amber-800 hover:bg-amber-100 transition-colors'
            >
              Tentar novamente
            </button>
          )}
          <button
            onClick={onAdvance}
            className={`flex-1 rounded-md px-4 py-2 text-sm font-medium text-white transition-colors ${
              result.correct
                ? 'bg-green-600 hover:bg-green-700'
                : 'bg-amber-600 hover:bg-amber-700'
            }`}
          >
            {result.correct ? 'Continuar' : 'Ver resposta e avançar'}
          </button>
        </div>

        {/* Typing fallback */}
        <details className='border-t pt-3'>
          <summary className='text-sm font-medium cursor-pointer'>
            Não consigo falar agora → Digitar resposta
          </summary>
          <div className='mt-3 space-y-2'>
            <input
              type='text'
              value={typedInput}
              onChange={(e) => setTypedInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleTypingSubmit()}
              placeholder='Digite em alemão...'
              className='w-full rounded-md border px-4 py-3 text-base focus:border-soul-red focus:outline-none focus:ring-1 focus:ring-soul-red'
              autoFocus
            />
            <button
              onClick={handleTypingSubmit}
              disabled={!typedInput.trim()}
              className='w-full rounded-md bg-soul-red px-4 py-3 text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-soul-red-dark transition-colors'
            >
              Verificar resposta
            </button>
          </div>
        </details>
      </div>
    );
  }

  // Idle, listening, or processing state
  return (
    <div className='space-y-4'>
      <p className='text-lg font-medium'>{getPromptText()}</p>

      {getTargetText() && (
        <p className='text-xl font-mono text-soul-red bg-red-50 px-4 py-3 rounded-lg'>
          {getTargetText()}
        </p>
      )}

      {audioItem && <AudioButton item={audioItem} />}

      {state === 'listening' && (
        <div className='rounded-lg border-2 border-soul-red bg-red-50 p-4 text-center animate-pulse'>
          <div className='flex items-center justify-center gap-2 text-soul-red font-medium'>
            <span className='relative'>
              <svg width='24' height='24' viewBox='0 0 24 24' fill='currentColor'>
                <path d='M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z' />
                <path fillRule='evenodd' d='M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z' clipRule='evenodd' />
              </svg>
            </span>
            <span>Ouvindo... Fale agora</span>
          </div>
          <div className='mt-2 flex justify-center gap-1'>
            <span className='w-2 h-2 rounded-full bg-soul-red animate-bounce' style={{animationDelay: '0ms'}} />
            <span className='w-2 h-2 rounded-full bg-soul-red animate-bounce' style={{animationDelay: '150ms'}} />
            <span className='w-2 h-2 rounded-full bg-soul-red animate-bounce' style={{animationDelay: '300ms'}} />
          </div>
        </div>
      )}

      {state === 'processing' && (
        <div className='rounded-lg border border-blue-200 bg-blue-50 p-4 text-center'>
          <div className='flex items-center justify-center gap-2 text-blue-700 font-medium'>
            <svg className='animate-spin' width='20' height='20' viewBox='0 0 24 24' fill='none'>
              <circle className='opacity-25' cx='12' cy='12' r='10' stroke='currentColor' strokeWidth='4' />
              <path className='opacity-75' fill='currentColor' d='M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z' />
            </svg>
            <span>Processando...</span>
          </div>
        </div>
      )}

      {error && (
        <div className='rounded-lg border border-red-200 bg-red-50 p-3 text-red-700 text-sm'>
          <strong>Erro:</strong> {error}
          <button
            onClick={handleStartListening}
            className='ml-2 text-sm underline hover:no-underline'
          >
            Tentar novamente
          </button>
        </div>
      )}

      {state === 'idle' && !error && (
        <button
          onClick={handleStartListening}
          className='w-full rounded-lg bg-soul-red px-6 py-4 text-lg font-medium text-white hover:bg-soul-red-dark transition-colors'
        >
          🎤 Iniciar gravação
        </button>
      )}

      {/* Engine info */}
      {engineName && state !== 'idle' && (
        <p className='text-xs text-center opacity-60'>
          Motor: {engineName === 'native' ? 'Navegador (Web Speech API)' : engineName === 'firefox-ondevice' ? 'Firefox (on-device)' : 'TinyASR (offline)'}
        </p>
      )}

      {/* Typing fallback */}
      <details className='border-t pt-3'>
        <summary className='text-sm font-medium cursor-pointer'>
          Não consigo falar agora → Digitar resposta
        </summary>
        <div className='mt-3 space-y-2'>
          <input
            type='text'
            value={typedInput}
            onChange={(e) => setTypedInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleTypingSubmit()}
            placeholder='Digite em alemão...'
            className='w-full rounded-md border px-4 py-3 text-base focus:border-soul-red focus:outline-none focus:ring-1 focus:ring-soul-red'
            autoFocus
          />
          <button
            onClick={handleTypingSubmit}
            disabled={!typedInput.trim()}
            className='w-full rounded-md bg-soul-red px-4 py-3 text-sm font-medium text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-soul-red-dark transition-colors'
          >
            Verificar resposta
          </button>
        </div>
      </details>
    </div>
  );
}