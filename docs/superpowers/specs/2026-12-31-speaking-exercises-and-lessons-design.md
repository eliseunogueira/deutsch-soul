# Speaking Exercises & Lesson Expansion Design
## Deutsch Soul | Phase 3 Implementation

---

## 1. Intent & Why

**Goal**: Enable learners to **speak German to progress** — validating pronunciation and production through speech recognition, while expanding the curriculum with new lessons.

**Why now**: The foundation (L01, L02, lesson flow, progress tracking, mastery calculator) is solid. Speaking is the missing core feature for "must speak to progress." New lessons validate the content pipeline.

---

## 2. Goals, Non-Goals, Anti-Goals

### Goals
- **Speaking exercises** integrated into lesson flow (practice → recall stages)
- **Two exercise types**:
  1. *Repeat*: "Repeat this German sentence" → speech recognition → compare to expected
  2. *Answer*: "Answer this question in German" → free-form recognition → keyword/pattern matching against learned content
- **Hybrid speech recognition** (Approach A): Native Web Speech API primary, TinyASR-web optional offline mode, Firefox 160+ native on-device
- **3+ new lessons** (L03, L04, L05) following existing JSON schema
- **Code polish**: TypeScript strict, tests for critical logic, error boundaries, component decomposition

### Non-Goals
- Full spaced repetition UI (backend exists in `masteryCalculator`, UI deferred)
- Pronunciation *scoring* (phonetic assessment) — only recognition + keyword match
- Teacher/tutor tools, accounts, cloud sync
- Mobile app / PWA (later)

### Anti-Goals
- Don't claim "accurate pronunciation scoring" — label as "speaking practice"
- Don't block lesson progress if speech recognition unavailable — graceful fallback to typing
- Don't add heavy dependencies (>50 KB total for speech features)

---

## 3. Constraints

| Constraint | Detail |
|------------|--------|
| **Browser support** | Chrome 25+/Edge 79+/Safari 14.1+/Firefox 160+ (on-device) |
| **German language** | Must work for `de-DE` in all supported browsers |
| **Offline/privacy** | TinyASR-web optional (~34 MB); native API cloud in Chrome/Edge <139 |
| **Bundle size** | Speech features ≤ 50 KB gzipped (excluding optional TinyASR model) |
| **Content pipeline** | New lessons via JSON only, no code changes |
| **Fallback** | Typing-based exercise when recognition unavailable |

---

## 4. Approaches Considered

### Approach A: Pragmatic Hybrid (Chosen)
- **Primary**: Native `SpeechRecognition` / `webkitSpeechRecognition` (0 KB)
- **Optional offline**: TinyASR-web loaded dynamically (~34 MB model, WASM)
- **Firefox 160+**: Auto-detect `SpeechRecognition.available()` + `install()` for on-device
- **Graceful degradation**: Show "Speech not available" → offer typing alternative

**Trade-offs**: 
- ✅ Maximum compatibility today
- ✅ Best UX per browser capabilities
- ✅ Minimal code (native wrapper ~100 lines)
- ⚠️ Cloud processing in Chrome/Edge <139 (mitigated: user consent, optional TinyASR)
- ⚠️ Two recognition engines to maintain (mitigated: unified adapter interface)

### Approach B: TinyASR-web Only
- Single engine, consistent behavior, best German accuracy (7.7% WER), fully offline
- **Trade-offs**: 34 MB mandatory download, WASM integration complexity, maintenance burden

### Approach C: Native Only (Minimal)
- Built-in API only, accept cloud/offline variance
- **Trade-offs**: Simplest code, but no offline option for Chrome/Edge/Safari users

---

## 5. Technical Design

### 5.1 Speech Recognition Adapter Interface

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
  lang: string;           // 'de-DE'
  continuous: boolean;    // false for single utterance
  interimResults: boolean;
  // TinyASR-specific
  modelPath?: string;     // '/models/de.tinyasr.wasm'
  beamSize?: number;      // 1 or 4
}
```

### 5.2 Engine Implementations

| Engine | File | Key Details |
|--------|------|-------------|
| **Native** | `src/features/speech/engines/NativeEngine.ts` | Wraps `webkitSpeechRecognition` / `SpeechRecognition`, handles browser prefixes, auto-restart on error |
| **Firefox On-Device** | `src/features/speech/engines/FirefoxOnDeviceEngine.ts` | Checks `SpeechRecognition.available()`, calls `install('de')` if needed, uses standard API |
| **TinyASR** | `src/features/speech/engines/TinyASREngine.ts` | Dynamic import WASM, Web Worker, loads model on demand, caches in IndexedDB |

### 5.3 Engine Selector (Auto-Detection)

```typescript
// src/features/speech/SpeechRecognizer.ts
async function getBestEngine(): Promise<SpeechRecognitionEngine> {
  // 1. Firefox 160+ on-device (privacy + offline)
  if (await FirefoxOnDeviceEngine.isAvailable()) return new FirefoxOnDeviceEngine();
  
  // 2. Native Web Speech API (widest support)
  if (await NativeEngine.isAvailable()) return new NativeEngine();
  
  // 3. TinyASR (user opts in via settings)
  if (userPrefersOffline && await TinyASREngine.isAvailable()) return new TinyASREngine();
  
  throw new Error('No speech recognition available');
}
```

### 5.4 Speaking Exercise Types

#### Type 1: Repeat Exercise (`speaking_repeat`)
```json
{
  "id": "L03-EX01",
  "type": "speaking_repeat",
  "prompt": "Repita em alemão:",
  "targetText": "Ich komme aus Brasilien.",
  "acceptableVariants": ["Ich komm aus Brasilien"],
  "skillTested": "pronunciation",
  "relatedItemId": "L03-04",
  "audioItemId": "L03-04"
}
```
- **Flow**: Show German text → Play audio → User speaks → Recognize → Compare (normalized) → Feedback
- **Matching**: Normalize both (lowercase, trim punctuation, handle `ß`/`ss`, `ä`/`ae`, etc.)

#### Type 2: Answer Exercise (`speaking_answer`)
```json
{
  "id": "L03-EX02",
  "type": "speaking_answer",
  "prompt": "Responda em alemão: 'De onde você é?'",
  "expectedKeywords": ["ich komme aus", "brasilien", "deutschland"],
  "acceptablePatterns": [
    "ich komme aus brasilien",
    "ich komme aus deutschland",
    "aus brasilien",
    "aus deutschland"
  ],
  "skillTested": "production",
  "relatedItemIds": ["L03-04", "L03-05"]
}
```
- **Flow**: Show question in Portuguese → User speaks German answer → Recognize → Keyword/pattern match → Feedback
- **Matching**: Check if recognized text contains expected keywords (fuzzy, order-insensitive)

### 5.5 ExerciseRunner Integration

Extend `ExerciseRunner.tsx` to handle new types:

```typescript
// In ExerciseRunner.tsx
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

### 5.6 SpeakingExercise Component

```typescript
// src/components/lesson/exercises/SpeakingExercise.tsx
interface SpeakingExerciseProps {
  exercise: SpeakingRepeatExercise | SpeakingAnswerExercise;
  items: LearningItem[];
  onSubmitResult: (correct: boolean, userAnswer: string) => void;
  onAdvance: () => void;
}

// States: idle → listening → processing → result (correct/incorrect) → retry/advance
// Uses SpeechRecognizer adapter
// Shows visual feedback: waveform, "Ouvindo...", "Processando..."
// Fallback button: "Não consigo falar agora → Digitar"
```

---

## 6. Lesson Expansion (L03, L04, L05)

### L03: "Wo wohnst du?" (Where do you live?)
- **Phase 1, Day 11-15**
- Topics: Countries, cities, living situations, addresses
- Grammar: `wohnen` + prepositions (`in`, `aus`), accusative basics
- 8-10 items, 6-8 exercises (including 2 speaking)

### L04: "Was machst du gern?" (What do you like to do?)
- **Phase 1, Day 16-20**
- Topics: Hobbies, free time, frequency adverbs
- Grammar: `mögen`/`gern`, separable verbs intro, word order
- 8-10 items, 6-8 exercises (including 2 speaking)

### L05: "Die Zahlen 20-100 & Preise" (Numbers 20-100 & Prices)
- **Phase 1, Day 21-25**
- Topics: Numbers 20-100, shopping, prices, `kosten`
- Grammar: Compound numbers, `wie viel`, accusative objects
- 8-10 items, 6-8 exercises (including 2 speaking)

**All lessons**: Follow existing JSON schema, validated against `LEARNING_METHODOLOGY.md` checklist.

---

## 7. Code Polish (Parallel Track)

| Area | Action |
|------|--------|
| **TypeScript** | Enable `strict: true`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes` in `tsconfig.json` |
| **Tests** | Add Vitest for: `masteryCalculator`, `useLessonProgress`, `audioPlayer`, `shuffle`, speech adapter |
| **Error Boundaries** | Wrap `LessonScreen`, `ExerciseRunner` in React error boundaries with friendly fallback |
| **Component Decomposition** | Split `LessonScreen` (300+ lines) → `PresentationStage`, `PracticeStage`, `RecallStage`, `CompleteStage` |
| **Accessibility** | ARIA labels on exercises, keyboard navigation, focus management, screen-reader announcements for results |
| **Oxlint** | Add type-aware rules, React hooks exhaustive-deps, no-unused-vars |

---

## 8. What's Left to the Builder

1. **Implement speech engines** (Native, Firefox, TinyASR) behind adapter interface
2. **Build `SpeakingExercise` component** with visual states (idle/listening/processing/result)
3. **Extend exercise types** in `types/lesson.ts` and `ExerciseRunner`
4. **Create L03, L04, L05 JSON** following methodology checklist
5. **Add TypeScript strict config** and fix resulting errors
6. **Write tests** for critical logic (mastery, progress, speech matching)
7. **Add error boundaries** and accessibility improvements
8. **Document lesson authoring** in `docs/LESSON_AUTHORING.md`

---

## 9. Approval

**Approved by**: [User]
**Date**: 2026-12-31
**Next step**: Invoke `superpowers:writing-plans` for implementation phases