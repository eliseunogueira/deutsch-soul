# Deutsch Soul

A personal German-learning application designed for native Portuguese speakers (especially Brazilians). Deutsch Soul makes German accessible through practical sentences, contextual learning, pronunciation guidance, native audio, and interactive exercises.

## Learning Methodology

The app follows a structured sequence: **Sentence → Meaning → Pronunciation → Context → Practice → Recall**

Every lesson helps students understand, hear, pronounce, and independently use German in real conversations.

### Core Principles

- Teach through complete, useful everyday sentences from the beginning
- Introduce vocabulary and grammar through context rather than isolated memorization
- Use Brazilian Portuguese for explanations
- Prioritize standard contemporary German (Hochdeutsch)
- Introduce pronunciation difficulties progressively
- Avoid overwhelming beginners with complex grammatical terminology
- Use repetition and spaced revision to reinforce retention
- Prioritize practical communication over memorizing theoretical rules

## Features

### Current Implementation

- **Lessons L01–L05** covering greetings, introductions, origin/age/profession, basic conversations, and practical dialogues
- **Interactive exercise types**:
  - Listening recognition
  - Translation production (PT → DE)
  - Context matching
  - Sentence building
  - Error correction
  - Active recall (speaking/writing)
- **Audio system**: Web Speech API TTS with German voice selection and pronunciation practice
- **Progress tracking**: Zustand + localStorage persistence with mastery calculation
- **Visual design**: "Modern Lexicon" editorial-inspired theme (warm paper canvas, serif headings, refined interactions)

### 90-Day Learning Structure

| Phase | Days | Focus |
| :--- | :--- | :--- |
| **Foundation** | 1–30 | Alphabet, greetings, numbers, pronouns, basic verbs, everyday vocabulary |
| **Communication** | 31–60 | Family, work, food/shopping/travel, questions, present tense, short conversations |
| **Practical German** | 61–90 | Daily routines, past experiences, opinions, dialogues, speaking/listening assessments |

## Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **State**: Zustand (persisted to localStorage)
- **Styling**: Tailwind CSS v4
- **Audio**: Web Speech API (speech synthesis) + tinyasr-web (speech recognition)
- **Testing**: Vitest + React Testing Library
- **Linting**: Oxlint
- **No backend**: All data and progress stored locally

## Project Structure

```
src/
├── components/
│   ├── lesson/          # LessonScreen, ItemCard, ExerciseRunner, exercises/
│   ├── audio/           # VoiceSelector, AudioButton
│   └── progress/        # ProgressDashboard
├── data/lessons/        # L01.json–L05.json, index.ts (lesson registry)
├── features/
│   ├── learning/        # useLessonProgress, masteryCalculator
│   └── speech/          # Speech recognition engines & matching
├── store/               # voiceStore (Zustand + localStorage)
├── types/lesson.ts      # Complete type definitions
└── utils/               # audioPlayer, shuffle
```

## Getting Started

### Prerequisites

- Node.js 20+
- Modern browser with Web Speech API support (Chrome, Edge, Firefox, Safari)

### Installation

```bash
npm install
```

### Development

```bash
npm run dev        # Start Vite dev server
npm run build      # TypeScript compile + Vite production build
npm run preview    # Preview production build
npm run lint       # Run Oxlint
npm run test       # Run Vitest tests
```

## Design System ("Modern Lexicon")

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--color-canvas` | `#F8F6F2` | Page background (warm paper) |
| `--color-text-main` | `#1A1D1A` | Primary text (deep charcoal) |
| `--color-brand` | `#3A5A40` | Primary actions, links (forest green) |
| `--color-brand-hover` | `#2F4A33` | Hover state |
| `--color-muted` | `#6B7A6F` | Secondary text |
| `--color-error` | `#B8332A` | Error/incorrect feedback (burnt brick) |
| `--color-success` | `#3A7A3A` | Success/correct feedback |
| `--font-heading` | `"Merriweather", Georgia, serif` | Headlines, lesson titles |
| `--font-body` | `system-ui, -apple-system, sans-serif` | UI, body text |
| `--max-content-width` | `600px` | Maximum content container width |

## Lesson Data Format

Lessons are stored as JSON files in `src/data/lessons/`:

```json
{
  "id": "L01",
  "title": "Greetings & Introductions",
  "phase": 1,
  "day": 1,
  "items": [
    {
      "id": "L01-01",
      "german": "Hallo, ich heiße Maria.",
      "portuguese": "Olá, eu me chamo Maria.",
      "pronunciation": "Rálo, i háiße María.",
      "ipa": "[ˈhalo ˈɪç ˈhaɪsə maˈʁiːa]",
      "audioUrl": "",
      "vocabulary": [...],
      "grammarNotes": "..."
    }
  ]
}
```

## Speech Recognition

The app supports multiple recognition engines (auto-selected by browser):
- **Chrome/Edge**: Native Web Speech API
- **Firefox**: On-device recognition via tinyasr-web (WASM)
- **Fallback**: Graceful degradation when unavailable

## Known Constraints
- Browser speech synthesis voices vary by OS/browser
- German voice may not be installed on all devices
- Speech recognition accuracy varies by browser
- No reliable phonetic scoring without dedicated implementation
- Graceful fallbacks implemented for unavailable speech features

## Roadmap
- [ ] Phase 3: Interactive exercises refinement
- [ ] Phase 4: Progress and review (spaced repetition)
- [ ] Phase 5: Curriculum expansion (L06+)
- [ ] Phase 6: Polish and evaluation

## Philosophy
> **Don't just teach the student to recognise German. Teach them to understand it, pronounce it and use it independently.**

The application grows alongside the learner—remaining practical, motivating, and technically simple.

---

*Built with React, TypeScript, Tailwind CSS, and the Web Speech API.*