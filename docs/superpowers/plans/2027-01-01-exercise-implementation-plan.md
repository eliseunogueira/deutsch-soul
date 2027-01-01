# Missing Pronunciation Exercise Components Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the remaining pronunciation exercise types that are defined in the types but missing from the UI: Listening Recognition, Translation Production, Context Matching, Sentence Building, Error Correction, and Recall exercises.

**Architecture:** Build each exercise component following the existing pattern used in `PerceptionExercise.tsx` - type-safe, accessible, and matching the app's design system. Integrate with `PronunciationLabRoutes.tsx` and use existing audio playback hooks.

**Tech Stack:** React 19, TypeScript, Tailwind CSS, Web Speech API (existing), Zustand (progress tracking)

## Phase 1: Implementation Prerequisites

### Task 1: Create Exercise Data Structure
**Priority: HIGH** - All exercises depend on this

**Files to Create:**
- `src/modules/pronunciation/data/exercises.ts` - Exercise items data

**Interfaces:**
- Reads: None (new file)
- Produces: Exercise item arrays for each exercise type

- [ ] **Step 1: Create exercise item interfaces in types/exercises.ts (if not complete)**

Review existing interfaces:
- `ListeningExercise` - audioId, germanText, options, correctAnswer
- `ProductionExercise` - prompt, expectedPhoneme, feedback
- `ContextMatchingExercise` - germanPhrase, contexts, correctContextId
- `ErrorCorrectionExercise` - sentence, errors (position, type, correction)

- [ ] **Step 2: Create sample exercise data for each type**

Create data arrays with:
- 10-15 items per exercise type
- German audioIds mapped to existing phonemes
- Portuguese translations for listening exercises
- Real German sentences with errors for correction exercises

- [ ] **Step 3: Export exercise generators similar to perceptionEngine.ts**

Functions to create:
- `getListeningExercises()` 
- `getProductionExercises()`
- `getContextExercises()`
- `getErrorCorrectionExercises()`

---

## Phase 2: Core Exercise Components

### Task 2: Listening Recognition Exercise

**Files:**
- Create: `src/modules/pronunciation/components/ListeningRecognitionExercise.tsx`
- Read: `src/modules/pronunciation/types/exercises.ts`

**Interfaces:**
- Consumes: ListeningExercise items with audioIds
- Produces: User selection, correctness feedback

- [ ] **Step 1: Create component skeleton with props interface**

```tsx
interface ListeningRecognitionExerciseProps {
  exercise: ListeningExercise;
  onComplete: (answer: string, correct: boolean) => void;
  showExplanation?: boolean;
}
```

- [ ] **Step 2: Implement audio playback controls**

Use existing `useAudioPlayback` hook for play/stop/isPlaying

- [ ] **Step 3: Create option selection UI**

Radio buttons or cards for multiple choice, highlight correct/incorrect

- [ ] **Step 4: Add feedback display**

Show correct answer, explanation after submission

- [ ] **Step 5: Add reset/restart functionality**

Allow user to replay audio and try again

---

### Task 3: Translation Production Exercise

**Files:**
- Create: `src/modules/pronunciation/components/TranslationProductionExercise.tsx`

**Interfaces:**
- Consumes: ListeningExercise with German text
- Produces: User input string compared to expected translation

- [ ] **Step 1: Create component with text input field**

- [ ] **Step 2: Add audio playback support**

- [ ] **Step 3: Implement answer validation**

Compare user input to correctAnswer (case-insensitive, with tolerance for accents)

- [ ] **Step 4: Add hint button**

Show first letter or word as hint

- [ ] **Step 5: Display results with explanation**

---

### Task 4: Context Matching Exercise

**Files:**
- Create: `src/modules/pronunciation/components/ContextMatchingExercise.tsx`

**Interfaces:**
- Consumes: ContextMatchingExercise with germanPhrase and contexts
- Produces: Selected context index

- [ ] **Step 1: Create drag-and-drop or click-to-match UI**

- [ ] **Step 2: Add audio playback for German phrase**

- [ ] **Step 3: Implement matching logic**

- [ ] **Step 4: Show results with real-world context explanation**

---

### Task 5: Error Correction Exercise

**Files:**
- Create: `src/modules/pronunciation/components/ErrorCorrectionExercise.tsx`

**Interfaces:**
- Consumes: ErrorCorrectionExercise with sentence and errors array
- Produces: User corrections

- [ ] **Step 1: Create sentence display with highlighted error positions**

- [ ] **Step 2: Add clickable error spans that open correction dropdowns**

- [ ] **Step 3: Implement correction options**

Each error position shows possible corrections

- [ ] **Step 4: Validate all corrections**

- [ ] **Step 5: Provide grammar explanation for each error**

---

### Task 6: Sentence Building Exercise

**Files:**
- Create: `src/modules/pronunciation/components/SentenceBuildingExercise.tsx`

**Interfaces:**
- Consumes: Word bank array, target sentence
- Produces: User-built sentence order

- [ ] **Step 1: Create draggable word bank**

Use react-dnd or simple click-to-add mechanism

- [ ] **Step 2: Add target sentence display (hidden initially)**

- [ ] **Step 3: Implement sentence validation**

- [ ] **Step 4: Add reset button to clear user sentence**

---

### Task 7: Recall Exercise

**Files:**
- Create: `src/modules/pronunciation/components/RecallExercise.tsx`

**Interfaces:**
- Consumes: German phrase with hints
- Produces: User recall attempt

- [ ] **Step 1: Create hint display system**

Show progressive hints (first word, first 3 chars, full word)

- [ ] **Step 2: Add recall input field**

- [ ] **Step 3: Implement similarity matching**

Allow partial matches with edit distance

- [ ] **Step 4: Track hint usage for difficulty adjustment**

---

## Phase 3: Integration

### Task 8: Update PronunciationLabRoutes

**Files:**
- Modify: `src/modules/pronunciation/components/PronunciationLabRoutes.tsx`

**Interfaces:**
- Consumes: New exercise components
- Produces: Integrated exercise tabs

- [ ] **Step 1: Add new exercise state for selected exercise ID**

- [ ] **Step 2: Add exercise type selection UI**

- [ ] **Step 3: Wire up new exercise components to routes**

- [ ] **Step 4: Handle exercise completion and progress tracking**

---

## Phase 4: Testing & Polish

### Task 9: Cross-Browser Testing

- [ ] **Step 1: Test Chrome**

- [ ] **Step 2: Test Firefox**

- [ ] **Step 3: Test Safari**

- [ ] **Step 4: Test mobile responsiveness**

### Task 10: Accessibility Audit

- [ ] **Step 1: Verify keyboard navigation**

- [ ] **Step 2: Check screen reader labels**

- [ ] **Step 3: Validate color contrast**

---

## Post-Completion Actions

- [ ] Run full test suite
- [ ] Update PRONUNCIATION_LAB.md documentation
- [ ] Create usage examples in comments
- [ ] Verify TypeScript compilation
- [ ] Update component exports in index.ts

---

## Estimated Effort

| Phase | Estimated Time | Risk Level |
|-------|---------------|------------|
| Phase 1 | 2-3 hours | Low |
| Phase 2 | 8-12 hours | Medium |
| Phase 3 | 2-3 hours | Low |
| Phase 4 | 2-3 hours | Low |
| **Total** | **14-21 hours** | **Medium** |

---

## Dependencies

- All audio IDs must exist in `AUDIO_MANIFEST`
- Speech recognition must be available for production exercises
- Web Speech API must be available for speaking exercises