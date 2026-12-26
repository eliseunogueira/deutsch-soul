import { lesson01 } from './lesson01';
// import { lesson02 } from './lesson02'; // Futuro

export const lessons = [lesson01]; // Array que crescerá sem mudar o App.tsx

export const getLessonById = (id: string) => lessons.find(l => l.id === id);
export const getAllLessons = () => lessons;