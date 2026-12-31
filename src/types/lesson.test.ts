// src/types/lesson.test.ts
// Type-check test to verify exercise types compile correctly

import type { SpeakingRepeatExercise, SpeakingAnswerExercise, Exercise } from './lesson';
import { describe, it, expect } from 'vitest';

describe('lesson types', () => {
  it('accepts SpeakingRepeatExercise', () => {
    const speakingRepeat: SpeakingRepeatExercise = {
      id: 'L03-EX01',
      type: 'speaking_repeat',
      prompt: 'Repita em alemão:',
      targetText: 'Ich wohne in Berlin.',
      audioItemId: 'L03-03',
      skillTested: 'pronunciation',
      relatedItemId: 'L03-03',
    };
    const exercise: Exercise = speakingRepeat;
    expect(exercise.type).toBe('speaking_repeat');
  });

  it('accepts SpeakingAnswerExercise', () => {
    const speakingAnswer: SpeakingAnswerExercise = {
      id: 'L03-EX02',
      type: 'speaking_answer',
      prompt: "Responda em alemão: 'Onde você mora?'",
      expectedKeywords: ['ich wohne in', 'brasilien', 'berlin'],
      acceptablePatterns: ['ich wohne in brasilien', 'ich wohne in berlin'],
      skillTested: 'production',
      relatedItemIds: ['L03-02', 'L03-03'],
    };
    const exercise: Exercise = speakingAnswer;
    expect(exercise.type).toBe('speaking_answer');
  });
});
