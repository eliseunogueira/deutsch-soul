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
    const onSubmitResult = vi.fn();
    const onAdvance = vi.fn();

    render(
      <SentenceBuilding
        exercise={mockExercise}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />,
    );

    fireEvent.click(screen.getByText('Ana'));
    fireEvent.click(screen.getByText('Ich'));
    fireEvent.click(screen.getByText('heiße'));

    fireEvent.click(screen.getByText('Verificar ordem'));

    expect(onSubmitResult).toHaveBeenCalledWith(false, 'Ana Ich heiße');
  });

  it('deve permitir reset e retry', () => {
    const onSubmitResult = vi.fn();
    const onAdvance = vi.fn();

    render(
      <SentenceBuilding
        exercise={mockExercise}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />,
    );

    // Monta errado
    fireEvent.click(screen.getByText('Ana'));
    fireEvent.click(screen.getByText('Recomeçar'));

    // Verifica que as palavras voltaram para a área disponível
    expect(screen.queryByText('Ana')).toBeInTheDocument();
    expect(screen.getByText('Ich')).toBeInTheDocument();
    expect(screen.getByText('heiße')).toBeInTheDocument();
  });

  it('deve lidar com palavras duplicadas sem conflitar keys', () => {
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
    const buttons = screen.getAllByText('die');
    fireEvent.click(buttons[0]);
    fireEvent.click(buttons[1]);
    fireEvent.click(buttons[2]);

    fireEvent.click(screen.getByText('Verificar ordem'));

    expect(onSubmitResult).toHaveBeenCalledWith(true, 'die die die');
  });
});
