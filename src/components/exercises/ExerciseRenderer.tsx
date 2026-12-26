// src/components/exercises/ExerciseRenderer.tsx
import { useState } from 'react';
import type { Exercise } from '../../types/lesson';

interface ExerciseRendererProps {
    exercise: Exercise;
    onComplete: (isCorrect: boolean) => void;
}

export function ExerciseRenderer({ exercise, onComplete }: ExerciseRendererProps) {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [textInput, setTextInput] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);

    const handleSubmit = () => {
        let correct = false;
        if (exercise.type === 'multiple-choice') {
            correct = selectedOption === exercise.correctAnswer;
        } else if (exercise.type === 'typing') {
            correct = textInput.trim().toLowerCase() === exercise.correctAnswer.toLowerCase();
        }

        setIsCorrect(correct);
        setIsSubmitted(true);
        onComplete(correct);
    };

    return (
        <div className="card mt-6 border-l-4 border-l-soul-red">
            <h3 className="text-xl font-bold text-soul-gray-900 mb-4">📝 Exercício de Prática</h3>
            <p className="text-soul-gray-700 mb-6">{exercise.prompt}</p>

            {exercise.type === 'multiple-choice' && (
                <div className="space-y-3 mb-6">
                    {exercise.options?.map((option, idx) => (
                        <button
                            key={idx}
                            onClick={() => !isSubmitted && setSelectedOption(option)}
                            disabled={isSubmitted}
                            className={`w-full text-left p-4 rounded-lg border-2 transition-all
                ${isSubmitted && option === exercise.correctAnswer ? 'border-green-500 bg-green-50' : ''}
                ${isSubmitted && selectedOption === option && option !== exercise.correctAnswer ? 'border-red-500 bg-red-50' : ''}
                ${!isSubmitted && selectedOption === option ? 'border-soul-red bg-red-50' : 'border-soul-gray-200 hover:border-soul-gray-300'}
              `}
                        >
                            {option}
                        </button>
                    ))}
                </div>
            )}

            {exercise.type === 'typing' && (
                <div className="mb-6">
                    <input
                        type="text"
                        value={textInput}
                        onChange={(e) => setTextInput(e.target.value)}
                        disabled={isSubmitted}
                        placeholder="Digite sua resposta em alemão..."
                        className={`w-full p-4 rounded-lg border-2 outline-none transition-all
              ${isSubmitted && isCorrect ? 'border-green-500 bg-green-50' : ''}
              ${isSubmitted && !isCorrect ? 'border-red-500 bg-red-50' : 'border-soul-gray-200 focus:border-soul-red'}
            `}
                    />
                </div>
            )}

            {!isSubmitted ? (
                <button
                    onClick={handleSubmit}
                    disabled={exercise.type === 'multiple-choice' ? !selectedOption : !textInput.trim()}
                    className="btn-primary w-full"
                >
                    Verificar Resposta
                </button>
            ) : (
                <div className={`p-4 rounded-lg ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    <p className="font-bold mb-1">{isCorrect ? '🎉 Richtig! (Correto!)' : '❌ Falsch. (Incorreto)'}</p>
                    <p className="text-sm">{exercise.feedback}</p>
                    {!isCorrect && <p className="text-sm mt-2 font-semibold">Resposta correta: {exercise.correctAnswer}</p>}
                </div>
            )}
        </div>
    );
}