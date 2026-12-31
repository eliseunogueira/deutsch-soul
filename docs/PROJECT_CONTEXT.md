# DEUTSCH SOUL
## Project Context & AI Development Instructions

### 1. Project Overview

Deutsch Soul is a personal German-learning application designed primarily for native Portuguese speakers, especially Brazilians.

Its purpose is to make German accessible through practical sentences, contextual learning, pronunciation guidance, native audio and interactive exercises.

This is not intended to be another generic language-learning application. It is a personalised learning environment that combines language education with technology.

The project will initially support a 90-day structured German-learning programme, progressing from beginner foundations towards practical A1 communication and selected A2 skills.

### 2. Core Learning Methodology

The learning experience must follow this sequence:

**Sentence → Meaning → Pronunciation → Context → Practice → Recall**

Every lesson should help the student understand, hear, pronounce and independently use German.

Each learning unit should include:

1. **German:** Original German word, expression or sentence.
2. **Portuguese:** Accurate Brazilian Portuguese translation.
3. **Pronunciation guide:** A simplified Portuguese-friendly approximation to help beginners understand the sounds.
4. **IPA:** International Phonetic Alphabet, available as an additional reference.
5. **Native audio:** Ability to listen to the German pronunciation repeatedly.
6. **Vocabulary:** Explanation of important words and expressions.
7. **Grammar:** Simple explanations in Portuguese, introduced according to the learner's level.
8. **Practice:** Exercises involving listening, reading, speaking and writing.
9. **Active recall:** Activities that require the learner to remember and produce German without immediately seeing the answer.

Pronunciation approximations must always be treated as learning aids, not as exact phonetic transcriptions. Native pronunciation should remain the reference.

### 3. Teaching Principles

- Teach through complete, useful everyday sentences from the beginning.
- Introduce vocabulary and grammar through context rather than isolated memorisation.
- Use Brazilian Portuguese for explanations.
- Prioritise standard contemporary German (Hochdeutsch).
- Introduce pronunciation difficulties progressively.
- Avoid overwhelming beginners with complex grammatical terminology.
- Use repetition and spaced revision to reinforce retention.
- Prioritise practical communication over memorising theoretical rules.

The student should be able to use what they learn in real conversations.

### 4. 90-Day Learning Structure

**Phase 1: Foundation (Days 1–30)**
- Alphabet and pronunciation.
- Greetings and introductions.
- Numbers, dates and time.
- Personal pronouns.
- Basic verbs and sentence structure.
- Everyday vocabulary.

**Phase 2: Communication (Days 31–60)**
- Family and relationships.
- Work and professional life.
- Food, shopping and travel.
- Questions and answers.
- Present tense and introductory grammatical cases.
- Short conversations.

**Phase 3: Practical German (Days 61–90)**
- Daily routines.
- Describing past experiences.
- Expressing opinions.
- Understanding short dialogues.
- Simulated conversations.
- Speaking and listening assessments.

The curriculum must remain realistic. The objective is a strong A1 foundation, with possible progress towards selected A2 competencies.

### 5. Application Features

The application should progressively incorporate:

- Structured lessons and learning paths.
- German-Portuguese sentence database.
- Pronunciation guides.
- German text-to-speech.
- Speech recognition and speaking exercises.
- Listening and comprehension exercises.
- Vocabulary revision.
- Progress tracking.
- Spaced repetition.
- Daily learning goals.
- Review of previously completed lessons.

### 6. Technical Direction

Preferred technologies:

- React
- TypeScript
- Zustand for application state.
- Web Speech API for speech synthesis and recognition, where supported.
- Local storage for initial progress persistence.

Keep the architecture lightweight, modular and maintainable.

Avoid unnecessary dependencies, complex infrastructure and premature backend development.

Test browser compatibility, especially German speech synthesis and speech recognition, before depending on these features.

### 7. Development Principles

The AI developer must:

1. Understand the existing project before changing files.
2. Preserve useful existing functionality.
3. Build incrementally, validating each feature before moving forward.
4. Keep the educational methodology separate from the application's presentation.
5. Ensure German vocabulary, translations and pronunciation references are linguistically reliable.
6. Avoid generating invented or inaccurate pronunciation information.
7. Keep the interface simple and focused on learning.
8. Prioritise a working learning experience over visual complexity.

Do not attempt to build the entire application at once.

Start with a small functional prototype and validate the learning experience before expanding.

### 8. First Development Objective

Before implementing the full application:

1. Inspect the existing repository and identify reusable components.
2. Propose a simple architecture.
3. Define the lesson data structure.
4. Create one complete demonstration lesson.
5. Implement the German sentence, Portuguese translation, pronunciation guide and native audio.
6. Add a basic exercise to test understanding and recall.

Wait for validation of this first lesson before expanding the curriculum.

### 9. Product Philosophy

Deutsch Soul is built around one principle:

**Don't just teach the student to recognise German. Teach them to understand it, pronounce it and use it independently.**

The application must grow alongside the learner, remaining practical, motivating and technically simple.