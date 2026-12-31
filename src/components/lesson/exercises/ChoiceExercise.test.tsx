import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ChoiceExercise } from './ChoiceExercise';

const exercise = {
  id: 'EX',
  type: 'context_matching' as const,
  prompt: 'Qual cumprimento?',
  options: ['Hallo!', 'Guten Tag!'],
  correctAnswer: 'Guten Tag!',
  skillTested: 'usage' as const,
};

describe('ChoiceExercise', () => {
  it.each([
    ['Guten Tag!', true],
    ['Hallo!', false],
  ])('registra %s uma única vez', (option, correct) => {
    const onSubmitResult = vi.fn();
    render(
      <ChoiceExercise exercise={exercise} onSubmitResult={onSubmitResult} onAdvance={vi.fn()} />,
    );
    fireEvent.click(screen.getByRole('button', { name: option }));
    expect(onSubmitResult).toHaveBeenCalledExactlyOnceWith(correct, option);
  });
});
