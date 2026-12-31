// src/components/lesson/exercises/SpeakingExercise.test.tsx
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SpeakingExercise } from './SpeakingExercise';
import type { SpeakingRepeatExercise, SpeakingAnswerExercise, LearningItem } from '../../../../types/lesson';
import { speechRecognizer } from '../../../features/speech/SpeechRecognizer';

// Mock speechRecognizer
vi.mock('../../../features/speech/SpeechRecognizer', () => ({
  speechRecognizer: {
    getEngine: vi.fn(),
    recognizeOnce: vi.fn(),
    stop: vi.fn(),
    reset: vi.fn(),
  },
}));

const mockItems: LearningItem[] = [
  {
    id: 'L03-03',
    category: 'city_statement',
    skill: 'vocabulary',
    register: 'neutral',
    german: 'Ich wohne in Berlin.',
    portuguese: 'Eu moro em Berlim.',
    pronunciationApproximation: 'Ikh vo-ne in Ber-lin',
    ipa: '/ɪç ˈvoːnə ɪn bɛʁˈliːn/',
    audio: { tts: { enabled: true, lang: 'de-DE', rate: 0.85 } },
    context: 'Dizer a cidade onde mora.',
    vocabularyNotes: 'Cidades usam "in" sem artigo.',
  },
];

const mockRepeatExercise: SpeakingRepeatExercise = {
  id: 'L03-EX03',
  type: 'speaking_repeat',
  prompt: 'Repita em alemão:',
  targetText: 'Ich wohne in Berlin.',
  audioItemId: 'L03-03',
  skillTested: 'pronunciation',
  relatedItemId: 'L03-03',
};

const mockAnswerExercise: SpeakingAnswerExercise = {
  id: 'L03-EX05',
  type: 'speaking_answer',
  prompt: "Responda em alemão: 'Onde você mora?'",
  expectedKeywords: ['ich wohne in', 'brasilien', 'berlin'],
  acceptablePatterns: ['ich wohne in brasilien', 'ich wohne in berlin'],
  skillTested: 'production',
  relatedItemIds: ['L03-02', 'L03-03'],
};

beforeEach(() => {
  vi.clearAllMocks();
  // Reset speechRecognizer mock
  (speechRecognizer.getEngine as any).mockResolvedValue({
    name: 'native',
    onResult: vi.fn(),
    onError: vi.fn(),
    onEnd: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
  });
  (speechRecognizer.recognizeOnce as any).mockResolvedValue('');
});

afterEach(() => {
  vi.resetAllMocks();
});

describe('SpeakingExercise', () => {
  it('renders speaking_repeat prompt and target text', () => {
    render(
      <SpeakingExercise
        exercise={mockRepeatExercise}
        items={mockItems}
        onSubmitResult={vi.fn()}
        onAdvance={vi.fn()}
      />
    );

    expect(screen.getByText('Repita em alemão:')).toBeInTheDocument();
    expect(screen.getByText('Ich wohne in Berlin.')).toBeInTheDocument();
  });

  it('renders speaking_answer prompt', () => {
    render(
      <SpeakingExercise
        exercise={mockAnswerExercise}
        items={mockItems}
        onSubmitResult={vi.fn()}
        onAdvance={vi.fn()}
      />
    );

    expect(screen.getByText("Responda em alemão: 'Onde você mora?'")).toBeInTheDocument();
  });

  it('shows AudioButton when audioItemId provided', () => {
    render(
      <SpeakingExercise
        exercise={mockRepeatExercise}
        items={mockItems}
        onSubmitResult={vi.fn()}
        onAdvance={vi.fn()}
      />
    );

    expect(screen.getByText('🔊 Ouvir')).toBeInTheDocument();
  });

  it('shows record button in idle state', () => {
    render(
      <SpeakingExercise
        exercise={mockRepeatExercise}
        items={mockItems}
        onSubmitResult={vi.fn()}
        onAdvance={vi.fn()}
      />
    );

    expect(screen.getByText('🎤 Iniciar gravação')).toBeInTheDocument();
  });

  it('shows typing fallback when expanded', () => {
    render(
      <SpeakingExercise
        exercise={mockRepeatExercise}
        items={mockItems}
        onSubmitResult={vi.fn()}
        onAdvance={vi.fn()}
      />
    );

    fireEvent.click(screen.getByText('Não consigo falar agora → Digitar resposta'));
    expect(screen.getByPlaceholderText('Digite em alemão...')).toBeInTheDocument();
  });

  it('calls onSubmitResult with correct result for speaking_repeat', async () => {
    const onSubmitResult = vi.fn();
    (speechRecognizer.recognizeOnce as any).mockResolvedValue('ich wohne in berlin');

    render(
      <SpeakingExercise
        exercise={mockRepeatExercise}
        items={mockItems}
        onSubmitResult={onSubmitResult}
        onAdvance={vi.fn()}
      />
    );

    // Click record button
    fireEvent.click(screen.getByText('🎤 Iniciar gravação'));

    // Wait for recognition to complete
    await waitFor(() => {
      expect(onSubmitResult).toHaveBeenCalledWith(true, 'ich wohne in berlin');
    });
  });

  it('calls onSubmitResult with incorrect result for speaking_repeat', async () => {
    const onSubmitResult = vi.fn();
    (speechRecognizer.recognizeOnce as any).mockResolvedValue('ich wohne in paris');

    render(
      <SpeakingExercise
        exercise={mockRepeatExercise}
        items={mockItems}
        onSubmitResult={onSubmitResult}
        onAdvance={vi.fn()}
      />
    );

    fireEvent.click(screen.getByText('🎤 Iniciar gravação'));

    await waitFor(() => {
      expect(onSubmitResult).toHaveBeenCalledWith(false, 'ich wohne in paris');
    });
  });

  it('shows result state after recognition', async () => {
    (speechRecognizer.recognizeOnce as any).mockResolvedValue('ich wohne in berlin');

    render(
      <SpeakingExercise
        exercise={mockRepeatExercise}
        items={mockItems}
        onSubmitResult={vi.fn()}
        onAdvance={vi.fn()}
      />
    );

    fireEvent.click(screen.getByText('🎤 Iniciar gravação'));

    await waitFor(() => {
      expect(screen.getByText('Muito bem!')).toBeInTheDocument();
    });
  });

  it('shows retry button when incorrect', async () => {
    (speechRecognizer.recognizeOnce as any).mockResolvedValue('ich wohne in paris');

    render(
      <SpeakingExercise
        exercise={mockRepeatExercise}
        items={mockItems}
        onSubmitResult={vi.fn()}
        onAdvance={vi.fn()}
      />
    );

    fireEvent.click(screen.getByText('🎤 Iniciar gravação'));

    await waitFor(() => {
      expect(screen.getByText('Tentar novamente')).toBeInTheDocument();
    });
  });

  it('shows engine name during recognition', async () => {
    (speechRecognizer.getEngine as any).mockResolvedValue({
      name: 'firefox-ondevice',
      onResult: vi.fn(),
      onError: vi.fn(),
      onEnd: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
    });
    // Delay the resolve to catch the processing state
    let resolvePromise: (value: string) => void;
    const promise = new Promise<string>((resolve) => {
      resolvePromise = resolve;
    });
    (speechRecognizer.recognizeOnce as any).mockReturnValue(promise);

    render(
      <SpeakingExercise
        exercise={mockRepeatExercise}
        items={mockItems}
        onSubmitResult={vi.fn()}
        onAdvance={vi.fn()}
      />
    );

    fireEvent.click(screen.getByText('🎤 Iniciar gravação'));

    // Check during processing state
    await waitFor(() => {
      expect(screen.getByText(/Firefox \(on-device\)/)).toBeInTheDocument();
    });

    // Resolve to complete the test
    resolvePromise!('ich wohne in berlin');
  });

  it('handles recognition error gracefully', async () => {
    // Use an error that's not 'no-speech' or 'aborted'
    (speechRecognizer.recognizeOnce as any).mockRejectedValue(new Error('audio-capture'));

    render(
      <SpeakingExercise
        exercise={mockRepeatExercise}
        items={mockItems}
        onSubmitResult={vi.fn()}
        onAdvance={vi.fn()}
      />
    );

    fireEvent.click(screen.getByText('🎤 Iniciar gravação'));

    await waitFor(() => {
      expect(screen.getByText(/Erro:/)).toBeInTheDocument();
      expect(screen.getByText('Tentar novamente')).toBeInTheDocument();
    });
  });
});