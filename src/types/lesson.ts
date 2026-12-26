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
}

export interface Exercise {
    id: string;
    type: 'multiple-choice' | 'typing' | 'ordering';
    prompt: string;
    options?: string[];
    correctAnswer: string;
    feedback: string;
}

export interface Lesson {
    id: string;
    title: string;
    level: string;
    objective: string;
    context: string;
    items: LearningItem[];
    exercises: Exercise[];
}