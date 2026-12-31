// src/components/lesson/exercises/SpeakingExercise.test.tsx
import { describe, it, expect, vi, afterEach, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SpeakingExercise } from './SpeakingExercise';
import type { SpeakingRepeatExercise, SpeakingAnswerExercise, LearningItem } from '../../../types/lesson';

// Mock speechRecognizer
vi.mock('../../../features/speech/SpeechRecognizer', () => ({
  speechRecognizer: {
    getEngine: vi.fn().mockResolvedValue({ name: 'native' }),
    recognizeOnce: vi.fn().mockResolvedValue('Ich komme aus Brasilien.'),
    stop: vi.fn(),
  },
}));

describe('SpeakingExercise', () => {
  const mockRepeatExercise: SpeakingRepeatExercise = {
    id: 'test-repeat',
    type: 'speaking_repeat',
    prompt: 'Repita:',
    targetText: 'Hallo Welt.',
    audioItemId: 'item-01',
    skillTested: 'pronunciation',
    relatedItemId: 'item-01',
  };

  const mockAnswerExercise: SpeakingAnswerExercise = {
    id: 'test-answer',
    type: 'speaking_answer',
    prompt: 'Diga hola:',
    expectedKeywords: ['hola'],
    skillTested: 'production',
    relatedItemIds: ['item-01'],
  };

  const mockItems: LearningItem[] = [
    {
      id: 'item-01',
      category: 'greeting',
      skill: 'vocabulary',
      register: 'neutral',
      german: 'Hallo Welt.',
      portuguese: 'Olá Mundo',
      pronunciationApproximation: 'Ola Mund',
      ipa: '/ˈolaʊ ˈmuːlt/',
      audio: { tts: { enabled: true, lang: 'de-DE', rate: 0.85 } },
      context: 'Test',
      vocabularyNotes: '',
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders speaking_repeat exercise', () => {
    render(
      <SpeakingExercise
        exercise={mockRepeatExercise}
        items={mockItems}
        onSubmitResult={vi.fn()}
        onAdvance={vi.fn()}
      />
    );

    expect(screen.getByText('Repita:')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /iniciar gravação/i })).toBeInTheDocument();
  });

  it('renders speaking_answer exercise', () => {
    render(
      <SpeakingExercise
        exercise={mockAnswerExercise}
        items={mockItems}
        onSubmitResult={vi.fn()}
        onAdvance={vi.fn()}
      />
    );

    expect(screen.getByText('Diga hola:')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /iniciar gravação/i })).toBeInTheDocument();
  });
});
