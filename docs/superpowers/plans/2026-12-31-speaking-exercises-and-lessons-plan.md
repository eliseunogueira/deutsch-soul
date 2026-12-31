# Speaking Exercises & Lesson Expansion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement hybrid speech recognition (native primary, TinyASR optional, Firefox 160+ on-device) with two speaking exercise types (repeat + answer), add 3 new lessons (L03-L05), and apply code polish (TS strict, tests, error boundaries, component decomposition).

**Architecture:** Pragmatic Hybrid approach — unified `SpeechRecognitionEngine` adapter interface with three implementations. Speaking exercises integrate into existing `ExerciseRunner` flow. Lessons added as JSON following established schema. Code polish applied incrementally.

**Tech Stack:** React 19, TypeScript, Vite, Zustand, Web Speech API, TinyASR-web (WASM, dynamic import), Vitest, Oxlint, Tailwind CSS.

**Spec:** `docs/superpowers/specs/2026-12-31-speaking-exercises-and-lessons-design.md`

## Global Constraints

- **Bundle limit**: Speech features ≤ 50 KB gzipped (excluding optional TinyASR model)
- **Browser support**: Chrome 25+/Edge 79+/Safari 14.1+/Firefox 160+ (on-device)
- **German language**: Must work for `de-DE` in all supported browsers
- **Fallback**: Typing alternative when speech recognition unavailable
- **No pronunciation scoring claims** — label as "speaking practice"
- **Content pipeline**: New lessons via JSON only, no code changes
- **TypeScript**: Enable `strict: true`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`
- **Tests**: Vitest for critical logic (mastery, progress, speech matching, engines)

## Review Focus

| Input / Condition | Expected Behavior | Test Location |
|-------------------|-------------------|---------------|
| No German voice installed | TTS falls back gracefully, shows "Áudio indisponível" | `audioPlayer.test.ts` |
| Speech recognition unavailable in browser | Speaking exercises show "Não consigo falar agora → Digitar" fallback | `SpeakingExercise.test.tsx` |
| Firefox 160+ without German model installed | `SpeechRecognition.install('de')` triggers download, then works | `FirefoxOnDeviceEngine.test.ts` |
| TinyASR model not cached | Dynamic import loads WASM + model (~34 MB), caches in IndexedDB | `TinyASREngine.test.ts` |
| Recognized text with `ß`/`ss`, `ä`/`ae`, punctuation variance | Normalized comparison treats as equivalent | `speechMatching.test.ts` |

---

### Task 1: TypeScript Strict Mode & Config

**Files:**
- Modify: `tsconfig.json`
- Modify: `tsconfig.app.json` (if exists)
- Test: `tsconfig.strict.test.ts` (type-check only)

**Interfaces:**
- Produces: Strict TS config that catches unsafe patterns

- [ ] **Step 1: Write the failing type-check**

```bash
# In tsconfig.json, add strict flags and run tsc --noEmit
# Expected: type errors in existing code
```

- [ ] **Step 2: Run type-check to verify failures**

Run: `npx tsc --noEmit`
Expected: FAIL with errors (unused vars, implicit any, index access, etc.)

- [ ] **Step 3: Fix all type errors in existing codebase**

Modify files as needed: add explicit types, handle null/undefined, fix index signatures

- [ ] **Step 4: Run type-check to verify clean**

Run: `npx tsc --noEmit`
Expected: PASS (no errors)

- [ ] **Step 5: Commit**

```bash
git add tsconfig.json tsconfig.app.json src/**/*.ts src/**/*.tsx
git commit -m "chore: enable TypeScript strict mode and fix type errors"
```

---

### Task 2: Speech Recognition Types & Adapter Interface

**Files:**
- Create: `src/features/speech/types.ts`
- Create: `src/features/speech/SpeechRecognizer.ts` (engine selector + unified API)
- Test: `src/features/speech/types.test.ts`

**Interfaces:**
- Produces: `SpeechRecognitionEngine` interface, `RecognitionConfig`, `SpeechRecognizer.getEngine()`, `SpeechRecognizer.recognizeOnce(config, onResult)`

- [ ] **Step 1: Write failing tests for types**

```typescript
// types.test.ts
import type { SpeechRecognitionEngine, RecognitionConfig } from './types';
const _checkEngine: SpeechRecognitionEngine = { name: 'native', isAvailable: async () => true, start: async () => {}, stop: () => {}, onResult: () => {}, onError: () => {}, onEnd: () => {} };
const _checkConfig: RecognitionConfig = { lang: 'de-DE', continuous: false, interimResults: true };
```

- [ ] **Step 2: Run test to verify types compile**

Run: `npx tsc --noEmit src/features/speech/types.test.ts`
Expected: PASS

- [ ] **Step 3: Implement `types.ts` with exact interfaces from spec**

```typescript
// src/features/speech/types.ts
export interface SpeechRecognitionEngine {
  name: 'native' | 'tinyasr' | 'firefox-ondevice';
  isAvailable(): Promise<boolean>;
  start(config: RecognitionConfig): Promise<void>;
  stop(): void;
  onResult: (transcript: string, isFinal: boolean) => void;
  onError: (error: string) => void;
  onEnd: () => void;
}

export interface RecognitionConfig {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  modelPath?: string;
  beamSize?: 1 | 4;
}
```

- [ ] **Step 4: Implement `SpeechRecognizer.ts` with engine selector**

```typescript
// src/features/speech/SpeechRecognizer.ts
export class SpeechRecognizer {
  private engine: SpeechRecognitionEngine | null = null;
  async getEngine(): Promise<SpeechRecognitionEngine> { /* ... */ }
  async recognizeOnce(config: RecognitionConfig): Promise<string> { /* ... */ }
  stop(): void { /* ... */ }
}
```

- [ ] **Step 5: Run type-check**

Run: `npx tsc --noEmit`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/features/speech/types.ts src/features/speech/SpeechRecognizer.ts src/features/speech/types.test.ts
git commit -m "feat(speech): add recognition engine types and unified recognizer"
```

---

### Task 3: Native Web Speech API Engine

**Files:**
- Create: `src/features/speech/engines/NativeEngine.ts`
- Test: `src/features/speech/engines/NativeEngine.test.ts`

**Interfaces:**
- Consumes: `SpeechRecognitionEngine` from Task 2
- Produces: `NativeEngine` class implementing `SpeechRecognitionEngine`

- [ ] **Step 1: Write failing tests**

```typescript
// NativeEngine.test.ts
import { NativeEngine } from './NativeEngine';
test('isAvailable returns true when SpeechRecognition exists', async () => {
  global.SpeechRecognition = class {}; // mock
  const engine = new NativeEngine();
  expect(await engine.isAvailable()).toBe(true);
});
test('start calls SpeechRecognition with config', async () => { /* ... */ });
test('onResult receives transcript', async () => { /* ... */ });
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/features/speech/engines/NativeEngine.test.ts`
Expected: FAIL (module not found)

- [ ] **Step 3: Implement `NativeEngine.ts`**

```typescript
// src/features/speech/engines/NativeEngine.ts
export class NativeEngine implements SpeechRecognitionEngine {
  name = 'native' as const;
  private recognition: SpeechRecognition | null = null;
  async isAvailable(): Promise<boolean> { /* check window.SpeechRecognition || webkitSpeechRecognition */ }
  async start(config: RecognitionConfig): Promise<void> { /* create recognition, set lang, continuous, interimResults, attach handlers */ }
  stop(): void { /* this.recognition?.stop() */ }
  onResult = (transcript: string, isFinal: boolean) => {};
  onError = (error: string) => {};
  onEnd = () => {};
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/features/speech/engines/NativeEngine.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/features/speech/engines/NativeEngine.ts src/features/speech/engines/NativeEngine.test.ts
git commit -m "feat(speech): implement NativeEngine for Web Speech API"
```

---

### Task 4: Firefox On-Device Engine

**Files:**
- Create: `src/features/speech/engines/FirefoxOnDeviceEngine.ts`
- Test: `src/features/speech/engines/FirefoxOnDeviceEngine.test.ts`

**Interfaces:**
- Consumes: `SpeechRecognitionEngine` from Task 2
- Produces: `FirefoxOnDeviceEngine` class implementing `SpeechRecognitionEngine`

- [ ] **Step 1: Write failing tests**

```typescript
// FirefoxOnDeviceEngine.test.ts
import { FirefoxOnDeviceEngine } from './FirefoxOnDeviceEngine';
test('isAvailable checks SpeechRecognition.available', async () => { /* mock available() */ });
test('install triggers model download for de', async () => { /* mock install() */ });
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/features/speech/engines/FirefoxOnDeviceEngine.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement `FirefoxOnDeviceEngine.ts`**

```typescript
// src/features/speech/engines/FirefoxOnDeviceEngine.ts
export class FirefoxOnDeviceEngine implements SpeechRecognitionEngine {
  name = 'firefox-ondevice' as const;
  private recognition: SpeechRecognition | null = null;
  async isAvailable(): Promise<boolean> { 
    return 'SpeechRecognition' in window && typeof SpeechRecognition.available === 'function' && await SpeechRecognition.available();
  }
  async start(config: RecognitionConfig): Promise<void> { 
    if (!await this.isAvailable()) await SpeechRecognition.install('de');
    /* then same as NativeEngine */
  }
  /* ... rest same as NativeEngine ... */
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/features/speech/engines/FirefoxOnDeviceEngine.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/features/speech/engines/FirefoxOnDeviceEngine.ts src/features/speech/engines/FirefoxOnDeviceEngine.test.ts
git commit -m "feat(speech): implement FirefoxOnDeviceEngine for Firefox 160+ on-device"
```

---

### Task 5: TinyASR Engine (Optional Offline)

**Files:**
- Create: `src/features/speech/engines/TinyASREngine.ts`
- Create: `src/features/speech/engines/tinyasr-worker.ts` (Web Worker wrapper)
- Test: `src/features/speech/engines/TinyASREngine.test.ts`

**Interfaces:**
- Consumes: `SpeechRecognitionEngine` from Task 2
- Produces: `TinyASREngine` class implementing `SpeechRecognitionEngine`
- Dynamic import: `@tinyasr/web` or similar WASM module

- [ ] **Step 1: Write failing tests**

```typescript
// TinyASREngine.test.ts
import { TinyASREngine } from './TinyASREngine';
test('isAvailable checks for WASM support', async () => { /* ... */ });
test('start loads model from IndexedDB or downloads', async () => { /* ... */ });
test('onResult emits recognized text', async () => { /* ... */ });
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/features/speech/engines/TinyASREngine.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement `TinyASREngine.ts` with dynamic import**

```typescript
// src/features/speech/engines/TinyASREngine.ts
export class TinyASREngine implements SpeechRecognitionEngine {
  name = 'tinyasr' as const;
  private worker: Worker | null = null;
  async isAvailable(): Promise<boolean> { return typeof Worker !== 'undefined' && typeof WebAssembly !== 'undefined'; }
  async start(config: RecognitionConfig): Promise<void> {
    const { TinyASR } = await import('@tinyasr/web'); // dynamic import
    this.worker = new Worker(new URL('./tinyasr-worker.ts', import.meta.url));
    this.worker.postMessage({ type: 'init', modelPath: config.modelPath || '/models/de.tinyasr.wasm', beamSize: config.beamSize || 4 });
    this.worker.onmessage = (e) => { if (e.data.type === 'result') this.onResult(e.data.text, e.data.isFinal); };
  }
  stop(): void { this.worker?.terminate(); this.worker = null; }
  onResult = (transcript: string, isFinal: boolean) => {};
  onError = (error: string) => {};
  onEnd = () => {};
}
```

- [ ] **Step 4: Implement `tinyasr-worker.ts`**

```typescript
// src/features/speech/engines/tinyasr-worker.ts
import { TinyASR } from '@tinyasr/web';
let asr: TinyASR | null = null;
self.onmessage = async (e) => { /* handle init, recognize, etc. */ };
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `npx vitest run src/features/speech/engines/TinyASREngine.test.ts`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/features/speech/engines/TinyASREngine.ts src/features/speech/engines/tinyasr-worker.ts src/features/speech/engines/TinyASREngine.test.ts
git commit -m "feat(speech): implement TinyASREngine for optional offline recognition"
```

---

### Task 6: Speech Matching Utilities (Normalize + Keyword Match)

**Files:**
- Create: `src/features/speech/speechMatching.ts`
- Test: `src/features/speech/speechMatching.test.ts`

**Interfaces:**
- Produces: `normalizeGerman(text: string): string`, `matchRepeat(expected: string, recognized: string): boolean`, `matchAnswer(keywords: string[], recognized: string): boolean`

- [ ] **Step 1: Write failing tests with spec values**

```typescript
// speechMatching.test.ts
import { normalizeGerman, matchRepeat, matchAnswer } from './speechMatching';

test('normalizeGerman handles ß/ss, ä/ae, punctuation', () => {
  expect(normalizeGerman('Ich komme aus Brasilien.')).toBe('ich komme aus brasilien');
  expect(normalizeGerman('Ich komme aus Brasilien')).toBe('ich komme aus brasilien');
  expect(normalizeGerman('Ich heiße Müller')).toBe('ich heisse mueller');
});

test('matchRepeat accepts normalized variants', () => {
  expect(matchRepeat('Ich komme aus Brasilien.', 'ich komme aus brasilien')).toBe(true);
  expect(matchRepeat('Ich heiße Ana', 'ich heisse ana')).toBe(true);
});

test('matchAnswer matches keywords order-insensitive', () => {
  expect(matchAnswer(['ich komme aus', 'brasilien'], 'eu venho do brasil ich komme aus brasilien')).toBe(true);
  expect(matchAnswer(['ich komme aus', 'deutschland'], 'aus deutschland')).toBe(true);
  expect(matchAnswer(['ich komme aus', 'brasilien'], 'ich bin ana')).toBe(false);
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/features/speech/speechMatching.test.ts`
Expected: FAIL

- [ ] **Step 3: Implement `speechMatching.ts`**

```typescript
// src/features/speech/speechMatching.ts
export function normalizeGerman(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/ß/g, 'ss')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/[.,!?;:]+$/, '')
    .replace(/\s+/g, ' ');
}

export function matchRepeat(expected: string, recognized: string): boolean {
  return normalizeGerman(expected) === normalizeGerman(recognized);
}

export function matchAnswer(keywords: string[], recognized: string): boolean {
  const norm = normalizeGerman(recognized);
  return keywords.every(k => norm.includes(normalizeGerman(k)));
}
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npx vitest run src/features/speech/speechMatching.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/features/speech/speechMatching.ts src/features/speech/speechMatching.test.ts
git commit -m "feat(speech): add speech matching utilities (normalize, repeat, answer)"
```

---

### Task 7: Speaking Exercise Types & Type Definitions

**Files:**
- Modify: `src/types/lesson.ts` (add `speaking_repeat`, `speaking_answer` types)
- Test: `src/types/lesson.test.ts` (type-check only)

**Interfaces:**
- Consumes: Existing `Exercise` types
- Produces: Extended `Exercise` union with two new types

- [ ] **Step 1: Add new exercise types to `lesson.ts`**

```typescript
// In src/types/lesson.ts
export interface SpeakingRepeatExercise extends BaseExercise {
  type: 'speaking_repeat';
  prompt: string;           // "Repita em alemão:"
  targetText: string;       // "Ich komme aus Brasilien."
  acceptableVariants?: string[];
  audioItemId?: string;     // For playing reference audio
  skillTested: 'pronunciation';
  relatedItemId: string;
}

export interface SpeakingAnswerExercise extends BaseExercise {
  type: 'speaking_answer';
  prompt: string;           // "Responda em alemão: 'De onde você é?'"
  expectedKeywords: string[]; // ['ich komme aus', 'brasilien']
  acceptablePatterns?: string[]; // Full phrase patterns
  skillTested: 'production';
  relatedItemIds: string[];
}

export type Exercise =
  | RecognitionExercise
  | ProductionExercise
  | SentenceBuildingExercise
  | SpeakingRepeatExercise
  | SpeakingAnswerExercise;
```

- [ ] **Step 2: Run type-check**

Run: `npx tsc --noEmit`
Expected: PASS

- [ ] **Step 3: Commit**

```bash
git add src/types/lesson.ts
git commit -m "feat(types): add speaking_repeat and speaking_answer exercise types"
```

---

### Task 8: SpeakingExercise Component

**Files:**
- Create: `src/components/lesson/exercises/SpeakingExercise.tsx`
- Create: `src/components/lesson/exercises/SpeakingExercise.test.tsx`
- Modify: `src/components/lesson/ExerciseRunner.tsx` (integrate new types)

**Interfaces:**
- Consumes: `SpeechRecognizer` (Task 2), `speechMatching` (Task 6), exercise types (Task 7)
- Produces: `SpeakingExercise` component handling both exercise types

- [ ] **Step 1: Write failing tests**

```tsx
// SpeakingExercise.test.tsx
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SpeakingExercise } from './SpeakingExercise';
import { SpeechRecognizer } from '../../../../features/speech/SpeechRecognizer';

// Mock SpeechRecognizer
jest.mock('../../../../features/speech/SpeechRecognizer');

test('speaking_repeat shows prompt, target text, and record button', () => { /* ... */ });
test('speaking_answer shows question prompt and record button', () => { /* ... */ });
test('onResult calls onSubmitResult with correct/incorrect', async () => { /* ... */ });
test('fallback button switches to typing mode', () => { /* ... */ });
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npx vitest run src/components/lesson/exercises/SpeakingExercise.test.tsx`
Expected: FAIL

- [ ] **Step 3: Implement `SpeakingExercise.tsx`**

```tsx
// src/components/lesson/exercises/SpeakingExercise.tsx
import { useState, useEffect, useRef } from 'react';
import type { SpeakingRepeatExercise, SpeakingAnswerExercise } from '../../../../types/lesson';
import { SpeechRecognizer } from '../../../../features/speech/SpeechRecognizer';
import { matchRepeat, matchAnswer } from '../../../../features/speech/speechMatching';
import { AudioButton } from '../AudioButton';

type SpeakingExercise = SpeakingRepeatExercise | SpeakingAnswerExercise;

interface Props {
  exercise: SpeakingExercise;
  items: LearningItem[];
  onSubmitResult: (correct: boolean, userAnswer: string) => void;
  onAdvance: () => void;
}

export function SpeakingExercise({ exercise, items, onSubmitResult, onAdvance }: Props) {
  const [state, setState] = useState<'idle' | 'listening' | 'processing' | 'result'>('idle');
  const [result, setResult] = useState<{ correct: boolean; transcript: string } | null>(null);
  const [useTyping, setUseTyping] = useState(false);
  const [typedInput, setTypedInput] = useState('');
  const recognizerRef = useRef(new SpeechRecognizer());

  // ... states: idle -> listening (show waveform) -> processing -> result (correct/incorrect)
  // ... onResult: get transcript, matchRepeat/matchAnswer, setResult, call onSubmitResult
  // ... fallback: "Não consigo falar agora → Digitar" toggles useTyping
  // ... typing mode: input + "Verificar" button using same matching logic
}
```

- [ ] **Step 4: Update `ExerciseRunner.tsx` to handle new types**

```tsx
// In ExerciseRunner.tsx
import { SpeakingExercise } from './exercises/SpeakingExercise';

// ... inside component
if (item.type === 'speaking_repeat' || item.type === 'speaking_answer') {
  return (
    <SpeakingExercise
      exercise={item}
      items={items}
      onSubmitResult={onSubmitResult}
      onAdvance={onAdvance}
    />
  );
}
```

- [ ] **Step 5: Run tests to verify they pass**

Run: `npx vitest run src/components/lesson/exercises/SpeakingExercise.test.tsx`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/components/lesson/exercises/SpeakingExercise.tsx src/components/lesson/exercises/SpeakingExercise.test.tsx src/components/lesson/ExerciseRunner.tsx
git commit -m "feat(exercises): add SpeakingExercise component for repeat and answer types"
```

---

### Task 9: Lesson L03 - "Wo wohnst du?"

**Files:**
- Create: `src/data/lessons/L03.json`
- Modify: `src/data/lessons/index.ts` (add L03 to export)

**Interfaces:**
- Consumes: Existing `Lesson` type, `LearningItem`, `Exercise` schemas
- Produces: Valid L03 lesson JSON

- [ ] **Step 1: Create L03.json following methodology checklist**

```json
// src/data/lessons/L03.json
{
  "lessonId": "L03",
  "phase": 1,
  "title": "Wo wohnst du?",
  "objective": "Ao final desta lição, o aluno será capaz de dizer onde mora (país, cidade, tipo de moradia) e perguntar onde a outra pessoa mora.",
  "context": "Você está conversando com um colega novo no curso de alemão. Vocês trocam informações sobre onde moram.",
  "items": [
    { "id": "L03-01", "category": "question_informal", "skill": "vocabulary", "register": "informal", "german": "Wo wohnst du?", "portuguese": "Onde você mora?", "pronunciationApproximation": "Vo vohnst du?", "ipa": "/voː ˈvoːnst duː/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Pergunta informal para saber onde alguém mora.", "vocabularyNotes": "'wohnen' = morar (verbo regular).", "grammarNotes": "Verbo 'wohnen' no presente: ich wohne, du wohnst, er/sie/es wohnt.", "usageNotes": "Formal: 'Wo wohnen Sie?'" },
    { "id": "L03-02", "category": "country_statement", "skill": "vocabulary", "register": "neutral", "german": "Ich wohne in Brasilien.", "portuguese": "Eu moro no Brasil.", "pronunciationApproximation": "Ikh vo-ne in Bra-zi-li-en", "ipa": "/ɪç ˈvoːnə ɪn bʁaˈziːli̯ən/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Resposta padrão para 'Wo wohnst du?' com país.", "vocabularyNotes": "'in' + país (neutro, sem artigo).", "grammarNotes": "Países neutros usam 'in' sem artigo: 'in Brasilien', 'in Deutschland'.", "usageNotes": "Não diga 'Ich wohne im Brasilien'." },
    { "id": "L03-03", "category": "city_statement", "skill": "vocabulary", "register": "neutral", "german": "Ich wohne in Berlin.", "portuguese": "Eu moro em Berlim.", "pronunciationApproximation": "Ikh vo-ne in Ber-lin", "ipa": "/ɪç ˈvoːnə ɪn bɛʁˈliːn/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Dizer a cidade onde mora.", "vocabularyNotes": "Cidades usam 'in' sem artigo.", "grammarNotes": "Mesma regra dos países neutros.", "usageNotes": "" },
    { "id": "L03-04", "category": "housing_type", "skill": "vocabulary", "register": "neutral", "german": "Ich wohne in einer Wohnung.", "portuguese": "Eu moro em um apartamento.", "pronunciationApproximation": "Ikh vo-ne ai-ner voh-nung", "ipa": "/ɪç ˈvoːnə ˈʔaɪnɐ ˈvoːnʊŋ/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Dizer o tipo de moradia.", "vocabularyNotes": "'Wohnung' = apartamento (feminino). 'Haus' = casa (neutro).", "grammarNotes": "'in einer Wohnung' = dativo feminino (in + dem = im, mas feminino = in der → einer).", "usageNotes": "Outros: 'in einem Haus', 'in einem Zimmer', 'in einer WG' (república)." },
    { "id": "L03-05", "category": "question_reciprocal", "skill": "vocabulary", "register": "informal", "german": "Und du? Wo wohnst du?", "portuguese": "E você? Onde você mora?", "pronunciationApproximation": "Unt du? Vo vohnst du?", "ipa": "/ʊnt duː voː ˈvoːnst duː/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Devolver a pergunta de forma natural.", "vocabularyNotes": "'Und du?' = E você? (informal).", "grammarNotes": "", "usageNotes": "Formal: 'Und Sie? Wo wohnen Sie?'" }
  ],
  "exercises": [
    { "id": "L03-EX01", "type": "sentence_building", "prompt": "Organize as palavras para formar: 'Eu moro no Brasil.'", "words": ["Ich", "wohne", "in", "Brasilien"], "correctOrder": ["Ich", "wohne", "in", "Brasilien"], "skillTested": "grammar", "relatedItemId": "L03-02" },
    { "id": "L03-EX02", "type": "listening_recognition", "prompt": "Ouça e selecione a tradução correta:", "audioItemId": "L03-01", "options": ["Como você se chama?", "Onde você mora?", "De onde você é?"], "correctAnswer": "Onde você mora?", "skillTested": "listening", "relatedItemId": "L03-01" },
    { "id": "L03-EX03", "type": "speaking_repeat", "prompt": "Repita em alemão:", "targetText": "Ich wohne in Berlin.", "acceptableVariants": ["Ich wohne in Berlin"], "audioItemId": "L03-03", "skillTested": "pronunciation", "relatedItemId": "L03-03" },
    { "id": "L03-EX04", "type": "context_matching", "prompt": "Você quer dizer que mora em um apartamento. Qual frase usa?", "options": ["Ich wohne in einem Haus.", "Ich wohne in einer Wohnung.", "Ich wohne in Brasilien."], "correctAnswer": "Ich wohne in einer Wohnung.", "skillTested": "usage", "relatedItemId": "L03-04" },
    { "id": "L03-EX05", "type": "speaking_answer", "prompt": "Responda em alemão: 'Onde você mora?'", "expectedKeywords": ["ich wohne in", "brasilien", "berlin", "deutschland"], "acceptablePatterns": ["ich wohne in brasilien", "ich wohne in berlin", "ich wohne in deutschland"], "skillTested": "production", "relatedItemIds": ["L03-02", "L03-03"] },
    { "id": "L03-EX06", "type": "translation_production", "prompt": "Como você pergunta informalmente 'Onde você mora?'", "correctAnswer": "Wo wohnst du?", "acceptableAnswers": ["Wo wohnst du?", "Wo wohnst du"], "skillTested": "production", "relatedItemId": "L03-01" }
  ],
  "reviewItems": [
    { "id": "L03-R01", "type": "active_recall", "prompt": "Situação: Alguém pergunta 'Wo wohnst du?' e você mora em São Paulo. Como responde?", "expectedAnswer": "Ich wohne in São Paulo.", "relatedItemId": "L03-02" },
    { "id": "L03-R02", "type": "active_recall", "prompt": "Situação: Você quer perguntar formalmente onde a pessoa mora.", "expectedAnswer": "Wo wohnen Sie?", "relatedItemId": "L03-01" }
  ],
  "metadata": { "estimatedDurationMinutes": 15, "difficultyLevel": "A1_beginner", "prerequisiteLessons": ["L02"], "nextLessons": ["L04"], "categories": ["question_informal", "country_statement", "city_statement", "housing_type", "question_reciprocal"], "skillsTrained": ["vocabulary", "listening", "production", "usage", "grammar", "pronunciation", "recall"] }
}
```

- [ ] **Step 2: Update `index.ts`**

```typescript
// src/data/lessons/index.ts
import L03 from './L03.json';
export const lessons = [L01, L02, L03] as Lesson[];
```

- [ ] **Step 3: Validate lesson loads in app**

Run: `npm run dev` → select L03 in dropdown → verify no console errors

- [ ] **Step 4: Commit**

```bash
git add src/data/lessons/L03.json src/data/lessons/index.ts
git commit -m "feat(lessons): add L03 - Wo wohnst du? (Where do you live?)"
```

---

### Task 10: Lesson L04 - "Was machst du gern?"

**Files:**
- Create: `src/data/lessons/L04.json`
- Modify: `src/data/lessons/index.ts`

**Interfaces:**
- Same as Task 9

- [ ] **Step 1: Create L04.json (hobbies, free time, mögen/gern, separable verbs intro)**

```json
// src/data/lessons/L04.json
{
  "lessonId": "L04",
  "phase": 1,
  "title": "Was machst du gern?",
  "objective": "Ao final desta lição, o aluno será capaz de falar sobre hobbies, atividades de lazer e frequência, usando 'gern', 'mögen' e verbos separáveis básicos.",
  "context": "Você está no intervalo do curso de alemão. Conversa com colegas sobre o que gostam de fazer no tempo livre.",
  "items": [
    { "id": "L04-01", "category": "question_hobby", "skill": "vocabulary", "register": "informal", "german": "Was machst du gern in deiner Freizeit?", "portuguese": "O que você gosta de fazer no tempo livre?", "pronunciationApproximation": "Vas ma-khst du gern in dai-ner frai-tsait?", "ipa": "/vas ˈmaxst duː ɡɛʁn ˈʔaɪ̯nɐ ˈfraɪ̯t͡saɪ̯t/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Pergunta padrão sobre hobbies.", "vocabularyNotes": "'Freizeit' = tempo livre. 'gern' = gostar (de fazer algo).", "grammarNotes": "'Was machst du gern?' = O que você faz gostosamente? Word order: verbo na 2ª posição.", "usageNotes": "" },
    { "id": "L04-02", "category": "hobby_reading", "skill": "vocabulary", "register": "neutral", "german": "Ich lese gern.", "portuguese": "Eu gosto de ler.", "pronunciationApproximation": "Ikh le-ze gern", "ipa": "/ɪç ˈleːzə ɡɛʁn/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Dizer que gosta de ler.", "vocabularyNotes": "'lesen' = ler. 'gern' depois do verbo.", "grammarNotes": "Estrutura: ich lese gern (não 'ich gern lese').", "usageNotes": "" },
    { "id": "L04-03", "category": "hobby_sport", "skill": "vocabulary", "register": "neutral", "german": "Ich mache gern Sport.", "portuguese": "Eu gosto de fazer esporte.", "pronunciationApproximation": "Ikh ma-khe gern shport", "ipa": "/ɪç ˈmaxə ɡɛʁn ʃpɔʁt/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Dizer que gosta de esportes.", "vocabularyNotes": "'Sport machen' = fazer esporte (expressão fixa).", "grammarNotes": "Verbo 'machen' conjugado: ich mache. 'gern' após o verbo.", "usageNotes": "" },
    { "id": "L04-04", "category": "hobby_music", "skill": "vocabulary", "register": "neutral", "german": "Ich höre gern Musik.", "portuguese": "Eu gosto de ouvir música.", "pronunciationApproximation": "Ikh hoe-re gern mu-sik", "ipa": "/ɪç ˈhøːʁə ɡɛʁn muˈziːk/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Dizer que gosta de ouvir música.", "vocabularyNotes": "'hören' = ouvir. 'Musik' = música.", "grammarNotes": "Verbo separável? Não. 'hören' é regular.", "usageNotes": "" },
    { "id": "L04-05", "category": "separable_verb_intro", "skill": "grammar", "register": "neutral", "german": "Ich gehe gern spazieren.", "portuguese": "Eu gosto de passear / caminhar.", "pronunciationApproximation": "Ikh ge-e gern shpa-tsi-ren", "ipa": "/ɪç ˈɡeːə ɡɛʁn ʃpaˈtsiːʁən/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Primeiro verbo separável: 'spazieren gehen'.", "vocabularyNotes": "'spazieren gehen' = passear, caminhar.", "grammarNotes": "Verbo separável: 'gehen' separa o prefixo 'spazieren'. Frase principal: 'Ich gehe spazieren.' Prefixo vai para o final.", "usageNotes": "Outros separáveis: 'aufstehen', 'anrufen', 'einkaufen', 'fernsehen'." },
    { "id": "L04-06", "category": "frequency_often", "skill": "vocabulary", "register": "neutral", "german": "Ich mache oft Sport.", "portuguese": "Eu faço esporte frequentemente.", "pronunciationApproximation": "Ikh ma-khe oft shport", "ipa": "/ɪç ˈmaxə ɔft ʃpɔʁt/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Expressar frequência.", "vocabularyNotes": "'oft' = frequentemente, muitas vezes.", "grammarNotes": "Advérbio de frequência antes do objeto/verbo principal: 'Ich mache oft Sport'.", "usageNotes": "Outros: 'manchmal' (às vezes), 'selten' (raramente), 'nie' (nunca), 'immer' (sempre)." },
    { "id": "L04-07", "category": "like_mogen", "skill": "vocabulary", "register": "neutral", "german": "Ich mag Kaffee.", "portuguese": "Eu gosto de café.", "pronunciationApproximation": "Ikh mak kaf-fe", "ipa": "/ɪç maːk ˈkafe/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Expressar gostar de algo (substantivo) com 'mögen'.", "vocabularyNotes": "'mögen' = gostar (verbo modal). Conjugação: ich mag, du magst, er/sie/es mag.", "grammarNotes": "'mögen' + substantivo (acusativo). Diferente de 'gern' + verbo.", "usageNotes": "Não confunda: 'Ich mag Kaffee' (substantivo) vs 'Ich trinke gern Kaffee' (verbo + gern)." },
    { "id": "L04-08", "category": "question_mogen", "skill": "vocabulary", "register": "informal", "german": "Magst du Tee?", "portuguese": "Você gosta de chá?", "pronunciationApproximation": "Makst du te?", "ipa": "/maːkst duː teː/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Perguntar se alguém gosta de algo.", "vocabularyNotes": "'Tee' = chá.", "grammarNotes": "Pergunta com verbo modal: 'Magst du...?'", "usageNotes": "Resposta: 'Ja, ich mag Tee.' / 'Nein, ich mag keinen Tee.'"
  ],
  "exercises": [
    { "id": "L04-EX01", "type": "sentence_building", "prompt": "Organize: 'Eu gosto de ler.'", "words": ["Ich", "lese", "gern"], "correctOrder": ["Ich", "lese", "gern"], "skillTested": "grammar", "relatedItemId": "L04-02" },
    { "id": "L04-EX02", "type": "listening_recognition", "prompt": "Ouça e selecione:", "audioItemId": "L04-05", "options": ["Eu gosto de café.", "Eu gosto de passear.", "Eu faço esporte."], "correctAnswer": "Eu gosto de passear.", "skillTested": "listening", "relatedItemId": "L04-05" },
    { "id": "L04-EX03", "type": "speaking_repeat", "prompt": "Repita em alemão:", "targetText": "Ich höre gern Musik.", "audioItemId": "L04-04", "skillTested": "pronunciation", "relatedItemId": "L04-04" },
    { "id": "L04-EX04", "type": "error_correction", "prompt": "O que está errado? 'Ich gern lese.'", "options": ["Nada, está correto.", "Word order: 'Ich lese gern.'", "Deveria ser 'Ich mag lese.'"], "correctAnswer": "Word order: 'Ich lese gern.'", "skillTested": "grammar", "relatedItemId": "L04-02" },
    { "id": "L04-EX05", "type": "speaking_answer", "prompt": "Responda em alemão: 'O que você gosta de fazer no tempo livre?'", "expectedKeywords": ["ich lese gern", "ich mache gern sport", "ich höre gern musik", "ich gehe gern spazieren"], "acceptablePatterns": ["ich lese gern", "ich mache gern sport", "ich höre gern musik", "ich gehe spazieren"], "skillTested": "production", "relatedItemIds": ["L04-02", "L04-03", "L04-04", "L04-05"] },
    { "id": "L04-EX06", "type": "translation_production", "prompt": "Como dizer 'Eu faço esporte frequentemente'?", "correctAnswer": "Ich mache oft Sport.", "acceptableAnswers": ["Ich mache oft Sport", "Ich mache oft Sport."], "skillTested": "production", "relatedItemId": "L04-06" }
  ],
  "reviewItems": [
    { "id": "L04-R01", "type": "active_recall", "prompt": "Situação: Alguém pergunta 'Was machst du gern?' e você gosta de nadar (schwimmen). Como responde?", "expectedAnswer": "Ich schwimme gern.", "relatedItemId": "L04-02" },
    { "id": "L04-R02", "type": "active_recall", "prompt": "Situação: Corrija a frase: 'Ich mag gern Kaffee.'", "expectedAnswer": "Ich mag Kaffee. (oder: Ich trinke gern Kaffee.)", "relatedItemId": "L04-07" }
  ],
  "metadata": { "estimatedDurationMinutes": 18, "difficultyLevel": "A1_beginner", "prerequisiteLessons": ["L03"], "nextLessons": ["L05"], "categories": ["question_hobby", "hobby_reading", "hobby_sport", "hobby_music", "separable_verb_intro", "frequency_often", "like_mogen", "question_mogen"], "skillsTrained": ["vocabulary", "listening", "production", "usage", "grammar", "pronunciation", "recall"] }
}
```

- [ ] **Step 2: Update `index.ts`**

```typescript
import L04 from './L04.json';
export const lessons = [L01, L02, L03, L04] as Lesson[];
```

- [ ] **Step 3: Validate in app**

Run: `npm run dev` → select L04 → verify

- [ ] **Step 4: Commit**

```bash
git add src/data/lessons/L04.json src/data/lessons/index.ts
git commit -m "feat(lessons): add L04 - Was machst du gern? (Hobbies & free time)"
```

---

### Task 11: Lesson L05 - "Die Zahlen 20-100 & Preise"

**Files:**
- Create: `src/data/lessons/L05.json`
- Modify: `src/data/lessons/index.ts`

**Interfaces:**
- Same as Task 9

- [ ] **Step 1: Create L05.json (numbers 20-100, shopping, prices, kosten)**

```json
// src/data/lessons/L05.json
{
  "lessonId": "L05",
  "phase": 1,
  "title": "Die Zahlen 20-100 & Preise",
  "objective": "Ao final desta lição, o aluno será capaz de entender e dizer números de 20 a 100, perguntar e dizer preços, e fazer compras básicas.",
  "context": "Você está em uma padaria em Berlim. Quer comprar pão, café e perguntar os preços.",
  "items": [
    { "id": "L05-01", "category": "number_20", "skill": "vocabulary", "register": "neutral", "german": "zwanzig", "portuguese": "vinte", "pronunciationApproximation": "tsvân-tsich", "ipa": "/ˈtsvantsɪç/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Número 20. Base para 21-29.", "vocabularyNotes": "", "grammarNotes": "Números 21-99: unidade + 'und' + dezena (ex: einundzwanzig = 21).", "usageNotes": "" },
    { "id": "L05-02", "category": "number_21", "skill": "vocabulary", "register": "neutral", "german": "einundzwanzig", "portuguese": "vinte e um", "pronunciationApproximation": "ain-unt-tsvân-tsich", "ipa": "/ˈaɪ̯nʊntˈtsvantsɪç/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "21. Padrão: 'ein' + 'und' + 'zwanzig'.", "vocabularyNotes": "", "grammarNotes": "Sempre: unidade + und + dezena. Sem espaços.", "usageNotes": "22 = zweiundzwanzig, 23 = dreiundzwanzig, etc." },
    { "id": "L05-03", "category": "number_30", "skill": "vocabulary", "register": "neutral", "german": "dreißig", "portuguese": "trinta", "pronunciationApproximation": "drai-sich", "ipa": "/ˈdʁaɪ̯sɪç/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "30. Terminação '-ßig' para dezenas redondas.", "vocabularyNotes": "", "grammarNotes": "40 = vierzig, 50 = fünfzig, 60 = sechzig, 70 = siebzig, 80 = achtzig, 90 = neunzig.", "usageNotes": "'sechzig' (não 'sechsig'), 'siebzig' (não 'siebenzig')." },
    { "id": "L05-04", "category": "number_100", "skill": "vocabulary", "register": "neutral", "german": "hundert", "portuguese": "cem", "pronunciationApproximation": "hun-dert", "ipa": "/ˈhʊndɐt/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "100.", "vocabularyNotes": "", "grammarNotes": "101 = hunderteins, 110 = hundertzehn.", "usageNotes": "" },
    { "id": "L05-05", "category": "price_question", "skill": "vocabulary", "register": "neutral", "german": "Was kostet das?", "portuguese": "Quanto custa isso?", "pronunciationApproximation": "Vas kos-tet das?", "ipa": "/vas ˈkɔstət das/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Perguntar preço de algo.", "vocabularyNotes": "'kosten' = custar. 'das' = isso/isto (neutro).", "grammarNotes": "Verbo 'kosten' regular: es kostet. Preço em euros: 'Das kostet 3 Euro.'", "usageNotes": "Plural: 'Was kosten die Brötchen?'" },
    { "id": "L05-06", "category": "price_statement", "skill": "vocabulary", "register": "neutral", "german": "Das kostet drei Euro fünfzig.", "portuguese": "Isso custa três euros e cinquenta.", "pronunciationApproximation": "Das kos-tet drai eu-ro fünt-sich", "ipa": "/das ˈkɔstət dʁaɪ ˈɔʏʁo ˈfʏnftsɪç/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Dizer preço com euros e centavos.", "vocabularyNotes": "'Euro' não muda no plural. 'Cent' opcional.", "grammarNotes": "Estrutura: [Artigo] + kostet + [número] + Euro + [número] (Cent).", "usageNotes": "2,50 = 'zwei Euro fünfzig' ou 'zwei Euro fünfzig Cent'." },
    { "id": "L05-07", "category": "shopping_brötchen", "skill": "vocabulary", "register": "neutral", "german": "Ich hätte gern ein Brötchen.", "portuguese": "Eu gostaria de um pãozinho.", "pronunciationApproximation": "Ikh hê-te gern ain brêt-shen", "ipa": "/ɪç ˈhɛtə ɡɛʁn aɪn ˈbʁøːtçən/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Pedir algo educadamente na padaria.", "vocabularyNotes": "'hätte gern' = gostaria (Konjunktiv II de 'haben'). 'Brötchen' = pãozinho (neutro).", "grammarNotes": "'Ich hätte gern' + accusativo. Padrão educado para pedidos.", "usageNotes": "Mais formal que 'Ich will...'. Use em lojas, restaurantes." },
    { "id": "L05-08", "category": "shopping_coffee", "skill": "vocabulary", "register": "neutral", "german": "Einen Kaffee, bitte.", "portuguese": "Um café, por favor.", "pronunciationApproximation": "Ai-nen kaf-fe, bi-te", "ipa": "/ˈaɪ̯nən ˈkafe ˈbɪtə/", "audio": {"tts":{"enabled":true,"lang":"de-DE","rate":0.85}}, "context": "Pedir café. Acusativo masculino.", "vocabularyNotes": "'Kaffee' = café (masculino). 'einen' = um (acusativo masc).", "grammarNotes": "Omite 'Ich hätte gern' — forma elíptica comum no balcão.", "usageNotes": "Sempre adicione 'bitte'." }
  ],
  "exercises": [
    { "id": "L05-EX01", "type": "sentence_building", "prompt": "Organize: 'Isso custa três euros.'", "words": ["Das", "kostet", "drei", "Euro"], "correctOrder": ["Das", "kostet", "drei", "Euro"], "skillTested": "grammar", "relatedItemId": "L05-06" },
    { "id": "L05-EX02", "type": "listening_recognition", "prompt": "Ouça o número:", "audioItemId": "L05-03", "options": ["vinte", "trinta", "quarenta"], "correctAnswer": "trinta", "skillTested": "listening", "relatedItemId": "L05-03" },
    { "id": "L05-EX03", "type": "speaking_repeat", "prompt": "Repita o número em alemão:", "targetText": "siebenundvierzig", "audioItemId": "L05-02", "skillTested": "pronunciation", "relatedItemId": "L05-02" },
    { "id": "L05-EX04", "type": "context_matching", "prompt": "Você quer pedir um pãozinho na padaria. O que diz?", "options": ["Ich will ein Brötchen.", "Ich hätte gern ein Brötchen.", "Ein Brötchen, bitte."], "correctAnswer": "Ich hätte gern ein Brötchen.", "skillTested": "usage", "relatedItemId": "L05-07" },
    { "id": "L05-EX05", "type": "speaking_answer", "prompt": "Responda em alemão: 'Quanto custa o café?' (assuma 2 euros 50)", "expectedKeywords": ["kostet", "zwei", "fünfzig", "euro"], "acceptablePatterns": ["das kostet zwei euro fünfzig", "zwei euro fünfzig", "kostet zwei euro fünfzig"], "skillTested": "production", "relatedItemIds": ["L05-05", "L05-06"] },
    { "id": "L05-EX06", "type": "translation_production", "prompt": "Como dizer '47' em alemão?", "correctAnswer": "siebenundvierzig", "acceptableAnswers": ["siebenundvierzig", "siebenundvierzig."], "skillTested": "production", "relatedItemId": "L05-02" }
  ],
  "reviewItems": [
    { "id": "L05-R01", "type": "active_recall", "prompt": "Situação: O pão custa 1 euro 20. Como diz em alemão?", "expectedAnswer": "Das kostet ein Euro zwanzig.", "relatedItemId": "L05-06" },
    { "id": "L05-R02", "type": "active_recall", "prompt": "Situação: Você quer pedir educadamente um café.", "expectedAnswer": "Einen Kaffee, bitte. / Ich hätte gern einen Kaffee.", "relatedItemId": "L05-08" }
  ],
  "metadata": { "estimatedDurationMinutes": 20, "difficultyLevel": "A1_beginner", "prerequisiteLessons": ["L04"], "nextLessons": [], "categories": ["number_20", "number_21", "number_30", "number_100", "price_question", "price_statement", "shopping_brötchen", "shopping_coffee"], "skillsTrained": ["vocabulary", "listening", "production", "usage", "grammar", "pronunciation", "recall"] }
}
```

- [ ] **Step 2: Update `index.ts`**

```typescript
import L05 from './L05.json';
export const lessons = [L01, L02, L03, L04, L05] as Lesson[];
```

- [ ] **Step 3: Validate in app**

Run: `npm run dev` → select L05 → verify

- [ ] **Step 4: Commit**

```bash
git add src/data/lessons/L05.json src/data/lessons/index.ts
git commit -m "feat(lessons): add L05 - Zahlen 20-100 & Preise (Numbers & prices)"
```

---

### Task 12: Error Boundaries & Component Decomposition

**Files:**
- Create: `src/components/ErrorBoundary.tsx`
- Modify: `src/components/lesson/LessonScreen.tsx` (split into stage components)
- Create: `src/components/lesson/PresentationStage.tsx`
- Create: `src/components/lesson/PracticeStage.tsx`
- Create: `src/components/lesson/RecallStage.tsx`
- Create: `src/components/lesson/CompleteStage.tsx`
- Test: `src/components/ErrorBoundary.test.tsx`

**Interfaces:**
- Consumes: React error boundary pattern
- Produces: `ErrorBoundary` component, decomposed lesson stages

- [ ] **Step 1: Write failing test for ErrorBoundary**

```tsx
// ErrorBoundary.test.tsx
import { render, screen } from '@testing-library/react';
import { ErrorBoundary } from './ErrorBoundary';

test('renders fallback when child throws', () => {
  const Throw = () => { throw new Error('test'); };
  render(<ErrorBoundary fallback={<div>Erro</div>}><Throw /></ErrorBoundary>);
  expect(screen.getByText('Erro')).toBeInTheDocument();
});
```

- [ ] **Step 2: Implement `ErrorBoundary.tsx`**

```tsx
// src/components/ErrorBoundary.tsx
import { Component, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state = { hasError: false, error: null };
  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}
```

- [ ] **Step 3: Split `LessonScreen.tsx` into 4 stage components**

```tsx
// PresentationStage.tsx
export function PresentationStage({ lesson, itemIndex, onNext }: Props) {
  const item = lesson.items[itemIndex];
  return (
    <div className='space-y-5'>
      <ItemCard key={item.id} item={item} />
      <footer className='flex justify-end'>
        <button onClick={onNext} className='rounded-md bg-soul-red px-6 py-3 text-sm font-medium text-white hover:bg-soul-red-dark'>
          {itemIndex === lesson.items.length - 1 ? 'Ir para a prática guiada' : 'Próximo item'}
        </button>
      </footer>
    </div>
  );
}

// PracticeStage.tsx
export function PracticeStage({ lesson, exerciseIndex, onSubmit, onAdvance }: Props) {
  const exercise = lesson.exercises[exerciseIndex];
  return (
    <div className='rounded-xl border p-5'>
      <ExerciseRunner
        items={lesson.items}
        key={`practice-${exercise.id}`}
        item={exercise}
        stage='practice'
        onSubmitResult={onSubmit}
        onAdvance={onAdvance}
      />
    </div>
  );
}

// RecallStage.tsx
export function RecallStage({ lesson, reviewIndex, onSubmit, onAdvance }: Props) {
  const review = lesson.reviewItems[reviewIndex];
  return (
    <div className='rounded-xl border border-purple-100 bg-purple-50 p-5'>
      <h3 className='text-sm font-semibold text-purple-800 mb-3'>Revisão Independente (Sem dicas)</h3>
      <ExerciseRunner
        items={lesson.items}
        key={`recall-${review.id}`}
        item={review}
        stage='recall'
        onSubmitResult={onSubmit}
        onAdvance={onAdvance}
      />
    </div>
  );
}

// CompleteStage.tsx
export function CompleteStage({ lesson, onRestart }: Props) {
  return (
    <section className='mx-auto max-w-2xl space-y-6 p-4 text-center'>
      <h1 className='text-2xl font-bold text-green-700'>Lição Concluída! 🎉</h1>
      <p className='text-base opacity-80'>Você completou "{lesson.title}". Suas tentativas foram salvas.</p>
      <button onClick={onRestart} className='rounded-md bg-soul-red px-6 py-3 text-sm font-medium text-white hover:bg-soul-red-dark'>
        Voltar ao início
      </button>
    </section>
  );
}
```

- [ ] **Step 4: Update `LessonScreen.tsx` to use stage components + ErrorBoundary**

```tsx
// LessonScreen.tsx
import { ErrorBoundary } from '../ErrorBoundary';
import { PresentationStage } from './PresentationStage';
import { PracticeStage } from './PracticeStage';
import { RecallStage } from './RecallStage';
import { CompleteStage } from './CompleteStage';

// Wrap each stage in ErrorBoundary
```

- [ ] **Step 5: Run tests and type-check**

Run: `npx vitest run && npx tsc --noEmit`
Expected: PASS

- [ ] **Step 6: Commit**

```bash
git add src/components/ErrorBoundary.tsx src/components/ErrorBoundary.test.tsx src/components/lesson/PresentationStage.tsx src/components/lesson/PracticeStage.tsx src/components/lesson/RecallStage.tsx src/components/lesson/CompleteStage.tsx src/components/lesson/LessonScreen.tsx
git commit -m "refactor(lesson): add ErrorBoundary and decompose LessonScreen into stage components"
```

---

### Task 13: Accessibility Improvements

**Files:**
- Modify: `src/components/lesson/exercises/SpeakingExercise.tsx` (ARIA, keyboard, screen reader)
- Modify: `src/components/lesson/ItemCard.tsx` (ARIA labels)
- Modify: `src/components/lesson/exercises/*.tsx` (focus management)
- Test: `src/components/accessibility.test.tsx`

**Interfaces:**
- Produces: ARIA labels, live regions, keyboard navigation, focus management

- [ ] **Step 1: Write failing accessibility tests**

```tsx
// accessibility.test.tsx
import { render, screen } from '@testing-library/react';
import { SpeakingExercise } from './exercises/SpeakingExercise';

test('SpeakingExercise has aria-live for status announcements', () => { /* ... */ });
test('Exercise buttons have aria-labels', () => { /* ... */ });
test('Focus moves to result after submit', () => { /* ... */ });
```

- [ ] **Step 2: Add ARIA to `SpeakingExercise.tsx`**

```tsx
// In SpeakingExercise.tsx
<div role="status" aria-live="polite" className="sr-only">
  {state === 'listening' && 'Ouvindo...'}
  {state === 'processing' && 'Processando...'}
  {result && result.correct ? 'Correto!' : result ? 'Incorreto' : ''}
</div>

<button 
  aria-label={state === 'listening' ? 'Parar gravação' : 'Iniciar gravação'}
  aria-pressed={state === 'listening'}
>
```

- [ ] **Step 3: Add ARIA to `ItemCard.tsx` and exercise components**

```tsx
// ItemCard.tsx
<AudioButton item={item} />
// AudioButton: add aria-label="Ouvir pronúncia de {item.german}"

// ChoiceExercise: role="radiogroup", aria-label={exercise.prompt}
```

- [ ] **Step 4: Run tests and type-check**

Run: `npx vitest run && npx tsc --noEmit`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add src/components/lesson/exercises/SpeakingExercise.tsx src/components/lesson/ItemCard.tsx src/components/lesson/exercises/*.tsx src/components/accessibility.test.tsx
git commit -m "feat(a11y): add ARIA labels, live regions, and keyboard navigation"
```

---

### Task 14: Unit Tests for Critical Logic

**Files:**
- Create: `src/features/learning/masteryCalculator.test.ts` (expand)
- Create: `src/features/learning/useLessonProgress.test.ts` (expand)
- Create: `src/utils/audioPlayer.test.ts`
- Create: `src/utils/shuffle.test.ts`
- Test: All above

**Interfaces:**
- Consumes: Existing implementations
- Produces: Comprehensive test coverage for critical logic

- [ ] **Step 1: Write tests for `masteryCalculator.ts`**

```ts
// masteryCalculator.test.ts
import { calculateItemMastery } from './masteryCalculator';

test('firstTryCorrect weights 1.0, recovered weights 0.6', () => {
  const attempts = [/* ... */];
  const result = calculateItemMastery(attempts);
  expect(result[0].masteryScore).toBe(80); // example
});

test('needsReview true when score < 70', () => { /* ... */ });
test('needsReview true when lastAttempt > 7 days', () => { /* ... */ });
```

- [ ] **Step 2: Write tests for `useLessonProgress.ts`**

```ts
// useLessonProgress.test.ts
import { useLessonProgress } from './useLessonProgress';

test('recordAttempt adds to attempts array', () => { /* ... */ });
test('markLessonComplete adds to completedLessons', () => { /* ... */ });
test('getLessonStats calculates accuracy', () => { /* ... */ });
test('resetProgress clears all', () => { /* ... */ });
```

- [ ] **Step 3: Write tests for `audioPlayer.ts`**

```ts
// audioPlayer.test.ts
import { audioPlayer } from './audioPlayer';

test('playFile resolves on ended', async () => { /* mock Audio */ });
test('playFile rejects on error', async () => { /* mock Audio error */ });
test('playTTS uses selected voice', async () => { /* mock speechSynthesis */ });
test('stop cancels current audio and TTS', () => { /* ... */ });
```

- [ ] **Step 4: Write tests for `shuffle.ts`**

```ts
// shuffle.test.ts
import { shuffle } from './shuffle';

test('shuffle returns same elements', () => { /* ... */ });
test('shuffle produces different order (probabilistic)', () => { /* ... */ });
test('shuffle does not mutate input', () => { /* ... */ });
```

- [ ] **Step 5: Run all tests**

Run: `npx vitest run`
Expected: PASS (all tests)

- [ ] **Step 6: Commit**

```bash
git add src/features/learning/masteryCalculator.test.ts src/features/learning/useLessonProgress.test.ts src/utils/audioPlayer.test.ts src/utils/shuffle.test.ts
git commit -m "test: add unit tests for mastery, progress, audio, shuffle"
```

---

### Task 15: Oxlint Type-Aware Rules & Final Validation

**Files:**
- Modify: `.oxlintrc.json` (add type-aware rules)
- Modify: `package.json` (add `tsrs` if needed for type-aware)
- Test: Full lint + type-check + test suite

**Interfaces:**
- Produces: Stricter linting, clean build

- [ ] **Step 1: Update `.oxlintrc.json`**

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": { "typeAware": true },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }],
    "@typescript-eslint/no-unused-vars": "error",
    "@typescript-eslint/no-explicit-any": "warn",
    "no-console": "warn"
  }
}
```

- [ ] **Step 2: Install `tsrs` for type-aware linting**

Run: `npm install -D tsrs`

- [ ] **Step 3: Run full validation suite**

Run: `npm run lint && npx tsc --noEmit && npm run test`
Expected: PASS (no lint errors, no type errors, all tests pass)

- [ ] **Step 4: Commit**

```bash
git add .oxlintrc.json package.json package-lock.json
git commit -m "chore: enable type-aware Oxlint rules and validate full suite"
```

---

### Task 16: Lesson Authoring Documentation

**Files:**
- Create: `docs/LESSON_AUTHORING.md`

**Interfaces:**
- Produces: Documentation for adding new lessons via JSON only

- [ ] **Step 1: Write `LESSON_AUTHORING.md`**

```markdown
# Lesson Authoring Guide

## Overview
Lessons are defined as JSON files in `src/data/lessons/`. No code changes needed.

## Required Fields
- lessonId: "L03" (unique, sequential)
- phase: 1 | 2 | 3
- title: "Wo wohnst du?"
- objective: What learner can do after lesson
- context: Everyday situation description
- items: Array of LearningItem
- exercises: Array of Exercise
- reviewItems: Array of ReviewItem
- metadata: Estimated duration, difficulty, prerequisites, categories, skills

## LearningItem Fields
- id: "L03-01"
- category: "question_informal" (for grouping)
- skill: "vocabulary" | "grammar" | "pronunciation" | "listening" | "production" | "usage" | "recall"
- register: "formal" | "informal" | "neutral"
- german: "Wo wohnst du?"
- portuguese: "Onde você mora?"
- pronunciationApproximation: "Vo vohnst du?"
- ipa: "/voː ˈvoːnst duː/"
- audio: { tts: { enabled: true, lang: "de-DE", rate: 0.85 } }
- context: Usage context in Portuguese
- vocabularyNotes, grammarNotes, usageNotes: Optional explanations

## Exercise Types
- listening_recognition: audioItemId + options + correctAnswer
- translation_production: prompt + correctAnswer + acceptableAnswers
- context_matching: prompt + options + correctAnswer
- sentence_building: prompt + words[] + correctOrder[]
- error_correction: prompt + options + correctAnswer
- speaking_repeat: prompt + targetText + audioItemId
- speaking_answer: prompt + expectedKeywords[] + acceptablePatterns[]
- recall: prompt + expectedAnswer

## Validation Checklist (from LEARNING_METHODOLOGY.md)
- [ ] German spelling/grammar correct
- [ ] Natural German expressions
- [ ] Accurate Portuguese translation
- [ ] Pronunciation guide validated against reference
- [ ] Suitable for learner level
- [ ] Clear learning objective
- [ ] Exercises test stated objective
- [ ] No unexplained vocabulary/grammar beyond level

## Adding a New Lesson
1. Create `LXX.json` in `src/data/lessons/`
2. Add import to `src/data/lessons/index.ts`
3. Run `npm run dev` and verify lesson loads
4. Run `npm run test` and `npm run lint`
```

- [ ] **Step 2: Commit**

```bash
git add docs/LESSON_AUTHORING.md
git commit -m "docs: add lesson authoring guide"
```

---

## Execution Order Summary

| Task | Description | Depends On |
|------|-------------|------------|
| 1 | TypeScript Strict Mode | — |
| 2 | Speech Types & Adapter Interface | 1 |
| 3 | NativeEngine | 2 |
| 4 | FirefoxOnDeviceEngine | 2 |
| 5 | TinyASREngine | 2 |
| 6 | Speech Matching Utils | 2 |
| 7 | Speaking Exercise Types | 1 |
| 8 | SpeakingExercise Component | 3,4,5,6,7 |
| 9 | Lesson L03 | 7,8 |
| 10 | Lesson L04 | 9 |
| 11 | Lesson L05 | 10 |
| 12 | Error Boundaries & Decomposition | 1 |
| 13 | Accessibility | 8,12 |
| 14 | Unit Tests | 1 |
| 15 | Oxlint Type-Aware & Validation | 1,14 |
| 16 | Lesson Authoring Docs | 9,10,11 |

---

## Estimated Effort

- **Core speech (Tasks 2-8)**: ~60% of effort
- **Lessons L03-L05 (Tasks 9-11)**: ~20% (content creation)
- **Code polish (Tasks 1,12-15)**: ~15%
- **Documentation (Task 16)**: ~5%

**Total**: ~16 focused tasks, each independently testable and commitable.