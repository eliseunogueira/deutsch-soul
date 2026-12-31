// src/components/lesson/exercises/TranslationProduction.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TranslationProduction } from './TranslationProduction';
import type { ProductionExercise } from '../../../types/lesson';

const mockExercise: ProductionExercise = {
  id: 'EX01',
  type: 'translation_production',
  prompt: "Como você diz 'Olá!' em alemão?",
  correctAnswer: 'Hallo!',
  acceptableAnswers: ['Hallo!', 'Hallo', 'hallo!', 'hallo'],
  skillTested: 'production',
  relatedItemId: 'L01-02',
};

describe('TranslationProduction', () => {
  it('deve aceitar respostas normalizadas (minúscula, sem pontuação final)', () => {
    const onSubmitResult = vi.fn();
    const onAdvance = vi.fn();

    render(
      <TranslationProduction
        exercise={mockExercise}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />,
    );

    const input = screen.getByPlaceholderText('Digite em alemão...');
    fireEvent.change(input, { target: { value: 'hallo' } }); // Sem exclamação, minúscula
    fireEvent.click(screen.getByText('Verificar resposta'));

    expect(onSubmitResult).toHaveBeenCalledWith(true, 'hallo');
  });

  it('deve rejeitar resposta incorreta e chamar onSubmitResult com false', () => {
    const onSubmitResult = vi.fn();
    const onAdvance = vi.fn();

    render(
      <TranslationProduction
        exercise={mockExercise}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />,
    );

    const input = screen.getByPlaceholderText('Digite em alemão...');
    fireEvent.change(input, { target: { value: 'Guten Tag' } });
    fireEvent.click(screen.getByText('Verificar resposta'));

    expect(onSubmitResult).toHaveBeenCalledWith(false, 'Guten Tag');
    expect(onAdvance).not.toHaveBeenCalled(); // Não avança automaticamente
  });

  it('deve permitir retry após erro sem registrar novo attempt', () => {
    const onSubmitResult = vi.fn();
    const onAdvance = vi.fn();

    render(
      <TranslationProduction
        exercise={mockExercise}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />,
    );

    // Primeira tentativa (errada)
    const input = screen.getByPlaceholderText('Digite em alemão...');
    fireEvent.change(input, { target: { value: 'Tschüss' } });
    fireEvent.click(screen.getByText('Verificar resposta'));
    expect(onSubmitResult).toHaveBeenCalledTimes(1);
    expect(onSubmitResult).toHaveBeenLastCalledWith(false, 'Tschüss');

    // Retry
    fireEvent.click(screen.getByText('Tentar novamente'));
    expect(screen.getByPlaceholderText('Digite em alemão...')).toHaveValue('');

    // Segunda tentativa (correta): o input foi recriado, buscar de novo
    fireEvent.change(screen.getByPlaceholderText('Digite em alemão...'), { target: { value: 'Hallo!' } });
    fireEvent.click(screen.getByText('Verificar resposta'));
    expect(onSubmitResult).toHaveBeenCalledTimes(2);
    expect(onSubmitResult).toHaveBeenLastCalledWith(true, 'Hallo!');
  });

  it('deve chamar onAdvance (sem onSubmitResult) ao clicar em "Ver resposta e avançar"', () => {
    const onSubmitResult = vi.fn();
    const onAdvance = vi.fn();

    render(
      <TranslationProduction
        exercise={mockExercise}
        onSubmitResult={onSubmitResult}
        onAdvance={onAdvance}
      />,
    );

    const input = screen.getByPlaceholderText('Digite em alemão...');
    fireEvent.change(input, { target: { value: 'Falso' } });
    fireEvent.click(screen.getByText('Verificar resposta'));

    // Agora clica em "Ver resposta e avançar"
    fireEvent.click(screen.getByText('Ver resposta e avançar'));

    expect(onAdvance).toHaveBeenCalledTimes(1);
    expect(onSubmitResult).toHaveBeenCalledTimes(1); // Não registrou novo attempt
  });
});
