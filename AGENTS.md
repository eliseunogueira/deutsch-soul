# Deutsch Soul - Project Documentation

## Overview
Deutsch Soul is a personal German-learning application designed primarily for native Portuguese speakers, especially Brazilians. The app makes German accessible through practical sentences, contextual learning, pronunciation guidance, native audio, and interactive exercises.

## Core Learning Methodology
The learning experience follows this sequence: **Sentence → Meaning → Pronunciation → Context → Practice → Recall**

Every lesson helps the student understand, hear, pronounce, and independently use German.

## Teaching Principles
- Teach through complete, useful everyday sentences from the beginning
- Introduce vocabulary and grammar through context rather than isolated memorization
- Use Brazilian Portuguese for explanations
- Prioritize standard contemporary German (Hochdeutsch)
- Introduce pronunciation difficulties progressively
- Avoid overwhelming beginners with complex grammatical terminology
- Use repetition and spaced revision to reinforce retention
- Prioritize practical communication over memorizing theoretical rules

The student should be able to use what they learn in real conversations.

## 90-Day Learning Structure
- **Phase 1: Foundation (Days 1-30)**: Alphabet, greetings, numbers, personal pronouns, basic verbs, everyday vocabulary
- **Phase 2: Communication (Days 31-60)**: Family, work, food/shopping/travel, questions/answers, present tense, short conversations
- **Phase 3: Practical German (Days 61-90)**: Daily routines, describing past experiences, expressing opinions, short dialogues, speaking/listening assessments

## Technical Direction
- **Preferred technologies**: React, TypeScript, Zustand for state management, Web Speech API for speech synthesis/recognition, Local storage for progress persistence
- **Keep architecture lightweight, modular, and maintainable**
- **Avoid unnecessary dependencies, complex infrastructure, and premature backend development**
- **Test browser compatibility** for German speech synthesis and recognition

## Development Principles (AI Developer Protocol)
1. Understand the existing repository before changing files
2. Preserve useful existing functionality
3. Build incrementally, validating each feature before moving forward
4. Keep educational methodology separate from presentation
5. Ensure German vocabulary, translations, and pronunciation references are linguistically reliable
6. Avoid generating invented or inaccurate pronunciation information
7. Keep the interface simple and focused on learning
8. Prioritize a working learning experience over visual complexity

## First Development Objective
Before implementing the full application:
1. Inspect the existing repository and identify reusable components
2. Propose a simple architecture
3. Define the lesson data structure
4. Create one complete demonstration lesson
5. Implement: German sentence, Portuguese translation, pronunciation guide, and native audio
6. Add a basic exercise to test understanding and recall

Wait for validation of this first lesson before expanding the curriculum.

## Product Philosophy
**Don't just teach the student to recognise German. Teach them to understand it, pronounce it and use it independently.**

The application must grow alongside the learner, remaining practical, motivating, and technically simple.

## Current Implementation Status
- ✅ Lessons L01 (Greetings/Introductions) and L02 (Origin/Age/Profession) fully implemented
- ✅ Lesson flow: Presentation → Practice (various exercise types) → Recall → Complete
- ✅ Exercise types: listening recognition, translation production, context matching, sentence building, error correction, recall
- ✅ Audio: Web Speech API TTS with voice selection, German language support
- ✅ Progress tracking: Zustand + localStorage persistence
- ✅ Mastery calculator: Session-based scoring with review scheduling
- ✅ UI components: ItemCard, LessonScreen, ExerciseRunner, FeedbackPanel, various exercise components
- ✅ Types: Complete lesson/item/exercise/review type definitions

## Design System (Premium Apple-inspired)

- **Dark mode**: Native dark mode as default experience
- **Responsive**: Mobile-first (640px+) with desktop breakpoints
- **Animations**: Smooth transitions (150ms ease-in-out)
- **Typography**: Inter (sans), EB Garamond (serif), Fira Code (mono)
- **Color Palette**: German-inspired green (#007A5E), Apple-like blue (#0A84FF)
- **See**: `docs/DESIGN_SYSTEM.md` for full design tokens

## Project Structure
```
src/
├── components/
│   ├── ui/                   - Reusable UI components (Card, Button, Input)
│   ├── lesson/               - Lesson components (ItemCard, LessonScreen, etc.)
│   ├── audio/                - Audio components (VoiceSelector, AudioButton)
│   └── progress/             - Progress components (ProgressDashboard)
├── components/lesson/exercises/  - Exercise types
├── pages/                    - Page components (Home)
├── data/lessons/             - L01.json, L02.json, index.ts
├── features/learning/        - useLessonProgress, masteryCalculator
├── features/speech/          - Speech recognition engines
├── modules/pronunciation/    - Pronunciation lab module
├── store/                    - voiceStore (zustand persist)
├── styles/                   - Design system utilities
├── types/lesson.ts           - Complete type definitions
└── utils/                    - audioPlayer, shuffle
```

## Available Scripts
- `dev`: Vite dev server
- `build`: TypeScript + Vite build
- `lint`: Oxlint
- `preview`: Vite preview
- `test`: Vitest run

## Key Decisions & Rationale
- **React 19 + TypeScript + Vite**: Modern, fast, lightweight stack
- **Zustand for state**: Simple, no boilerplate, persists to localStorage
- **Web Speech API for TTS**: No external dependencies, works in modern browsers
- **JSON-based lesson data**: Separates content from presentation, easy to expand
- **Tailwind CSS**: Utility-first, quick UI development, consistent theming
- **No backend**: All data and progress stored locally, zero server infrastructure

## Known Constraints
- Browser speech synthesis voices vary by OS and browser
- German voice may not be installed on all devices
- Speech recognition support and accuracy vary by browser
- Speech-to-text does not provide reliable phonetic scoring
- Graceful fallbacks needed when speech features unavailable
- Cannot claim accurate pronunciation scoring without genuine implementation

## Roadmap Phases (from DEVELOPMENT_ROADMAP.md)
- **Phase 0**: Repository inspection and planning (completed)
- **Phase 1**: Learning model and content structure (completed - L01, L02)
- **Phase 2**: Minimum viable lesson experience (completed)
- **Phase 3**: Interactive exercises (completed)
- **Phase 4**: Progress and review (spaced repetition) (completed)
- **Phase 5**: Curriculum expansion (L03+)
- **Phase 6**: Polish and evaluation

## Success Criteria
A lesson is successful when the learner can:
- Explain the meaning in context
- Recognize the expression when hearing it
- Produce it with understandable pronunciation
- Use it in an appropriate situation
- Recall it later without seeing the answer

**Build the smallest useful learning experience first. Validate it through real study. Expand only when the evidence justifies it.**