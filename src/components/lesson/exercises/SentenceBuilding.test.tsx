// src/components/lesson/exercises/SentenceBuilding.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SentenceBuilding } from './SentenceBuilding';
import type { SentenceBuildingExercise } from '../../../types/lesson';

const mockExercise: SentenceBuildingExercise = {
  id: 'EX04',
  type: 'sentence_building',
  prompt: "Organize as palavras para formar: 'Eu me chamo Ana.'",
  words: ['Ana', 'Ich', 'heiße'], // Embaralhado no JSON
  correctOrder: ['Ich', 'heiße', 'Ana'],
  skillTested: 'grammar',
  relatedItemId: 'L01-05',
};

describe('SentenceBuilding', () => {
  it('deve aceitar a ordem correta', () => {
    const onSubmitResult = vi.fn();
    const onAdvance = vi.fn();

    render(
      <SentenceBuilding
        exercise={mockExercise}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />,
    );

    // Clica na ordem correta (independente da ordem inicial embaralhada)
    fireEvent.click(screen.getByText('Ich'));
    fireEvent.click(screen.getByText('heiße'));
    fireEvent.click(screen.getByText('Ana'));

    fireEvent.click(screen.getByText('Verificar ordem'));

    expect(onSubmitResult).toHaveBeenCalledWith(true, 'Ich heiße Ana');
  });

  it('deve rejeitar ordem incorreta', () => {
    const exerciseWithWrongOrder: SentenceBuildingExercise = {
      id: 'EX05',
      type: 'sentence_building',
      prompt: 'Organize',
      words: ['Ana', 'heiße', 'Ich'],
      correctOrder: ['Ich', 'heiße', 'Ana'],
      skillTested: 'grammar',
    };

    const onSubmitResult = vi.fn();
    const onAdvance = vi.fn();

    render(
      <SentenceBuilding
        exercise={exerciseWithWrongOrder}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />,
    );

    // Clica em ordem errada
    fireEvent.click(screen.getByText('Ana'));
    fireEvent.click(screen.getByText('heiße'));
    fireEvent.click(screen.getByText('Ich'));

    fireEvent.click(screen.getByText('Verificar ordem'));

    expect(onSubmitResult).toHaveBeenCalledWith(false, 'Ana heiße Ich');
  });

  it('deve aceitar ordem com palavras repetidas', () => {
    const exerciseWithDuplicates: SentenceBuildingExercise = {
      id: 'EX-DUP',
      type: 'sentence_building',
      prompt: "Organize: 'die die die'",
      words: ['die', 'die', 'die'],
      correctOrder: ['die', 'die', 'die'],
      skillTested: 'grammar',
    };

    const onSubmitResult = vi.fn();
    const onAdvance = vi.fn();

    render(
      <SentenceBuilding
        exercise={exerciseWithDuplicates}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />,
    );

    // Clica nas três palavras (todas "die")
    const dieButtons = screen.getAllByText('die');
    if (dieButtons.length >= 3) {
      fireEvent.click(dieButtons[0]);
      fireEvent.click(dieButtons[1]);
      fireEvent.click(dieButtons[2]);
    }

    fireEvent.click(screen.getByText('Verificar ordem'));

    expect(onSubmitResult).toHaveBeenCalledWith(true, 'die die die');
  });
});
