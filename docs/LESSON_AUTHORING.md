# Lesson Authoring Guide

This guide explains how to create new lessons for Deutsch Soul. Lessons are defined as JSON files that separate educational content from presentation logic.

## Overview

Each lesson file (`L01.json`, `L02.json`, etc.) contains:
- **Items**: The core learning units (sentences with translations, pronunciation, audio)
- **Exercises**: Interactive practice activities
- **Review items**: Spaced-repetition recall items

## Lesson File Structure

```json
{
  "id": "L01",
  "title": "Saudações e Apresentações",
  "phase": 1,
  "day": 1,
  "description": "Aprenda a cumprimentar e se apresentar em alemão",
  "items": [...],
  "exercises": [...],
  "reviewItems": [...]
}
```

### Required Fields

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique lesson ID (format: `L` + two digits, e.g., `L01`) |
| `title` | string | Portuguese lesson title |
| `phase` | number | Curriculum phase (1-3) |
| `day` | number | Day in 90-day program (1-90) |
| `description` | string | Brief Portuguese description |
| `items` | LearningItem[] | Core vocabulary/sentences |
| `exercises` | Exercise[] | Practice activities |
| `reviewItems` | ReviewItem[] | Recall/spaced-repetition items |

---

## LearningItem Schema

Each item represents one German sentence with all learning support.

```json
{
  "id": "L01-01",
  "category": "greeting",
  "skill": "vocabulary",
  "register": "formal",
  "german": "Guten Tag!",
  "portuguese": "Bom dia!",
  "pronunciationApproximation": "Gú-ten Taak",
  "ipa": "/ˈɡuːtn̩ taːk/",
  "audio": {
    "tts": { "enabled": true, "lang": "de-DE", "rate": 0.85 },
    "fileUrl": null
  },
  "context": "Cumprimento formal usado durante o dia",
  "vocabularyNotes": "Guten = bom; Tag = dia. O 'n' final é nasal."
}
```

### Fields

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string | Yes | Unique ID: `L{lesson}-{number}` (e.g., `L01-01`) |
| `category` | string | Yes | Category: `greeting`, `introduction`, `origin`, `age`, `profession`, `country`, `city`, `housing`, `hobby`, `verb`, `number`, `price`, `shopping` |
| `skill` | string | Yes | Primary skill: `vocabulary`, `grammar`, `pronunciation`, `listening`, `production` |
| `register` | string | Yes | Formality: `formal`, `informal`, `neutral` |
| `german` | string | Yes | Complete German sentence |
| `portuguese` | string | Yes | Natural Portuguese translation |
| `pronunciationApproximation` | string | Yes | Brazilian Portuguese phonetic guide (e.g., `Gú-ten Taak`) |
| `ipa` | string | Yes | IPA transcription (e.g., `/ˈɡuːtn̩ taːk/`) |
| `audio` | AudioConfig | Yes | Audio configuration |
| `context` | string | Yes | Usage context in Portuguese |
| `vocabularyNotes` | string | No | Grammar/vocabulary breakdown in Portuguese |

### AudioConfig

```json
{
  "tts": {
    "enabled": true,
    "lang": "de-DE",
    "rate": 0.85,
    "voiceName": "Microsoft Hedda"
  },
  "fileUrl": null
}
```

| Field | Type | Description |
|-------|------|-------------|
| `tts.enabled` | boolean | Use Web Speech API synthesis |
| `tts.lang` | string | Language code (always `de-DE` for German) |
| `tts.rate` | number | Speech rate (0.5-2.0, default 0.85 for learners) |
| `tts.voiceName` | string | Optional specific voice name |
| `fileUrl` | string|null | Path to MP3 file in `public/audio/` (optional, overrides TTS) |

---

## Exercise Types

### 1. Listening Recognition (`listening_recognition`)

User hears audio and selects the correct German text.

```json
{
  "id": "L01-EX01",
  "type": "listening_recognition",
  "prompt": "O que você ouviu?",
  "audioItemId": "L01-01",
  "options": ["Guten Tag!", "Guten Morgen!", "Guten Abend!"],
  "correctAnswer": "Guten Tag!",
  "skillTested": "listening",
  "relatedItemId": "L01-01"
}
```

**Required fields:**
- `audioItemId`: Reference to the item whose audio plays
- `options`: Array of 3-4 German text options
- `correctAnswer`: Must match one option exactly

### 2. Translation Production (`translation_production`)

User sees Portuguese and types the German sentence.

```json
{
  "id": "L01-EX02",
  "type": "translation_production",
  "prompt": "Como se diz 'Bom dia!' em alemão?",
  "targetPortuguese": "Bom dia!",
  "acceptableAnswers": ["Guten Tag!", "Guten tag!"],
  "skillTested": "production",
  "relatedItemId": "L01-01"
}
```

**Required fields:**
- `targetPortuguese`: Portuguese prompt
- `acceptableAnswers`: Array of acceptable German answers (case-insensitive matching)

### 3. Context Matching (`context_matching`)

Match a German sentence to its usage situation.

```json
{
  "id": "L01-EX03",
  "type": "context_matching",
  "prompt": "Em que situação você usaria 'Guten Abend!'?",
  "targetGerman": "Guten Abend!",
  "options": [
    { "text": "Encontrando um amigo à tarde", "correct": false },
    { "text": "Cumprimentando alguém à noite", "correct": true },
    { "text": "Despedindo-se de manhã", "correct": false }
  ],
  "skillTested": "context",
  "relatedItemId": "L01-03"
}
```

**Required fields:**
- `targetGerman`: The German sentence
- `options`: Array of `{ text: string, correct: boolean }` (exactly one correct)

### 4. Sentence Building (`sentence_building`)

Reorder words to form a correct German sentence.

```json
{
  "id": "L01-EX04",
  "type": "sentence_building",
  "prompt": "Monte a frase: 'Me chamo Maria'",
  "targetGerman": "Ich heiße Maria.",
  "wordBlocks": ["Ich", "heiße", "Maria", "."],
  "skillTested": "grammar",
  "relatedItemId": "L01-02"
}
```

**Required fields:**
- `targetGerman`: Complete correct sentence
- `wordBlocks`: Array of word/token blocks (will be shuffled)

### 5. Error Correction (`error_correction`)

Identify and fix the error in a German sentence.

```json
{
  "id": "L01-EX05",
  "type": "error_correction",
  "prompt": "Corrija o erro: 'Ich heiss Maria.'",
  "incorrectGerman": "Ich heiss Maria.",
  "correctGerman": "Ich heiße Maria.",
  "errorType": "spelling",
  "explanation": "O 'ß' (Eszett) indica vogal longa. 'heiss' está incorreto.",
  "skillTested": "grammar",
  "relatedItemId": "L01-02"
}
```

**Required fields:**
- `incorrectGerman`: Sentence with error
- `correctGerman`: Fixed version
- `errorType`: `spelling`, `grammar`, `word_order`, `case`, `verb_form`
- `explanation`: Portuguese explanation of the error

### 6. Recall (`recall`)

Free recall without hints - user produces German from Portuguese cue.

```json
{
  "id": "L01-EX06",
  "type": "recall",
  "prompt": "Como se diz 'Me chamo Maria' em alemão?",
  "targetPortuguese": "Me chamo Maria",
  "acceptableAnswers": ["Ich heiße Maria.", "Ich heisse Maria."],
  "skillTested": "recall",
  "relatedItemId": "L01-02"
}
```

Same structure as `translation_production` but appears in review stage.

### 7. Speaking Repeat (`speaking_repeat`)

User repeats a German sentence aloud; speech recognition evaluates pronunciation.

```json
{
  "id": "L03-EX01",
  "type": "speaking_repeat",
  "prompt": "Repita em alemão:",
  "targetText": "Ich wohne in Berlin.",
  "audioItemId": "L03-03",
  "skillTested": "pronunciation",
  "relatedItemId": "L03-03"
}
```

**Required fields:**
- `targetText`: The exact German sentence to repeat
- `audioItemId`: Reference to item with audio for reference playback

**Matching:** Uses fuzzy matching with German normalization (ß→ss, ä→ae, ö→oe, ü→ue, case/punctuation ignored).

### 8. Speaking Answer (`speaking_answer`)

User answers a question in German based on previously learned content.

```json
{
  "id": "L03-EX02",
  "type": "speaking_answer",
  "prompt": "Responda em alemão: 'Onde você mora?'",
  "expectedKeywords": ["ich wohne in", "brasilien", "berlin"],
  "acceptablePatterns": ["ich wohne in brasilien", "ich wohne in berlin", "ich komme aus brasilien und wohne in berlin"],
  "skillTested": "production",
  "relatedItemIds": ["L03-02", "L03-03"]
}
```

**Required fields:**
- `expectedKeywords`: Array of required keywords (all must appear, order flexible)
- `acceptablePatterns`: Optional array of full acceptable answer patterns
- `relatedItemIds`: Array of item IDs this exercise draws from

**Matching:** Keywords matched case-insensitively after German normalization. Patterns use the same fuzzy matching.

---

## ReviewItem Schema

Review items power spaced repetition. They reference existing items for recall practice.

```json
{
  "id": "L01-R01",
  "type": "recall",
  "prompt": "Como se diz 'Me chamo Maria' em alemão?",
  "targetPortuguese": "Me chamo Maria",
  "acceptableAnswers": ["Ich heiße Maria."],
  "sourceItemId": "L01-02",
  "intervalDays": 1,
  "easeFactor": 2.5
}
```

| Field | Type | Description |
|-------|------|-------------|
| `id` | string | Unique ID: `L{lesson}-R{number}` |
| `type` | string | Currently only `recall` |
| `prompt` | string | Portuguese prompt for user |
| `targetPortuguese` | string | The concept to recall |
| `acceptableAnswers` | string[] | Valid German answers |
| `sourceItemId` | string | Reference to original LearningItem |
| `intervalDays` | number | Initial review interval (days) |
| `easeFactor` | number | SM-2 ease factor (default 2.5) |

---

## Naming Conventions

| Element | Format | Example |
|---------|--------|---------|
| Lesson ID | `L` + 2 digits | `L01`, `L03`, `L12` |
| Item ID | `{lesson}-{number}` | `L01-01`, `L03-05` |
| Exercise ID | `{lesson}-EX{number}` | `L01-EX01`, `L03-EX02` |
| Review Item ID | `{lesson}-R{number}` | `L01-R01`, `L03-R02` |

---

## Adding a New Lesson

1. **Create the JSON file**: `src/data/lessons/L{number}.json`
2. **Register in index**: Add to `src/data/lessons/index.ts`
3. **Test**: Run dev server and navigate to the lesson

### Example: Minimal Lesson

```json
{
  "id": "L06",
  "title": "Verbos Essenciais: Ter e Ser",
  "phase": 1,
  "day": 6,
  "description": "Aprenda os verbos mais importantes do alemão",
  "items": [
    {
      "id": "L06-01",
      "category": "verb",
      "skill": "vocabulary",
      "register": "neutral",
      "german": "Ich habe ein Buch.",
      "portuguese": "Eu tenho um livro.",
      "pronunciationApproximation": "Ík ha-be ain Buuk",
      "ipa": "/ɪç ˈhaːbə ʔaɪ̯n buːx/",
      "audio": { "tts": { "enabled": true, "lang": "de-DE", "rate": 0.85 } },
      "context": "Expressar posse com o verbo haben",
      "vocabularyNotes": "haben = ter. Conjugação: ich habe, du hast, er/sie/es hat..."
    }
  ],
  "exercises": [
    {
      "id": "L06-EX01",
      "type": "translation_production",
      "prompt": "Como se diz 'Eu tenho um livro' em alemão?",
      "targetPortuguese": "Eu tenho um livro",
      "acceptableAnswers": ["Ich habe ein Buch."],
      "skillTested": "production",
      "relatedItemId": "L06-01"
    }
  ],
  "reviewItems": [
    {
      "id": "L06-R01",
      "type": "recall",
      "prompt": "Como se diz 'Eu tenho um livro' em alemão?",
      "targetPortuguese": "Eu tenho um livro",
      "acceptableAnswers": ["Ich habe ein Buch."],
      "sourceItemId": "L06-01",
      "intervalDays": 1,
      "easeFactor": 2.5
    }
  ]
}
```

---

## Best Practices

### Content Quality
- **Use complete sentences** from Day 1 — no isolated word lists
- **Prioritize practical German** — things learners actually say
- **Provide context** — every item needs `context` and `vocabularyNotes`
- **Verify IPA** — use reliable sources (Duden, Wiktionary, Forvo)
- **Natural Portuguese** — translations should sound Brazilian, not robotic

### Exercise Design
- **One skill per exercise** — don't mix listening + production
- **3-4 options** for multiple choice — avoid obvious distractors
- **Accept variations** — include `acceptableAnswers` for common alternatives
- **Progressive difficulty** — start with recognition, end with recall

### Audio
- **Default to TTS** — `tts.enabled: true` works everywhere
- **Use fileUrl for** — native speaker recordings, specific dialects, or when TTS quality is insufficient
- **Rate 0.85** — slower than default for learner comprehension

### Spaced Repetition
- **Include 2-3 reviewItems per lesson** — covers key sentences
- **IntervalDays: 1** for first review, then algorithm handles spacing
- **Reference sourceItemId** — enables progress tracking

---

## Validation Checklist

Before committing a new lesson:

- [ ] All IDs follow naming convention
- [ ] Every item has all required fields
- [ ] IPA verified with authoritative source
- [ ] Portuguese translations are natural (Brazilian)
- [ ] Exercises reference existing item IDs
- [ ] `acceptableAnswers` include common variations
- [ ] Review items reference valid `sourceItemId`
- [ ] JSON is valid (run `npx tsc --noEmit` to check)
- [ ] Lesson loads in dev server without errors

---

## Registering the Lesson

In `src/data/lessons/index.ts`:

```typescript
import L06 from './L06.json';

export const lessons = [L01, L02, L03, L04, L05, L06] as const;
export type LessonId = typeof lessons[number]['id'];
```

The lesson will automatically appear in the lesson selector.