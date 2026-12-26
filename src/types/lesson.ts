// src/types/lesson.ts

export interface LearningItem {
    id: string;
    german: string;
    portuguese: string;
    pronunciationApproximation: string;
    ipa?: string;
    context: string;
    vocabularyNotes?: string;
    grammarNotes?: string;
    usageNotes?: string;
}

export interface Exercise {
    id: string;
    type: 'multiple-choice' | 'typing' | 'ordering' | 'listening' | 'translation';
    prompt: string;
    options?: string[]; // Para multiple-choice
    correctAnswer: string;
    feedback: string;
    hint?: string; // Dica opcional
    audioText?: string; // Para exercícios de listening
    wordBank?: string[]; // Para exercícios de ordering
}

export interface Lesson {
    id: string;
    title: string;
    level: string;
    objective: string;
    context: string;
    items: LearningItem[];
    exercises: Exercise[];
    reviewItems?: string[]; // IDs de itens de lições anteriores para revisar
}