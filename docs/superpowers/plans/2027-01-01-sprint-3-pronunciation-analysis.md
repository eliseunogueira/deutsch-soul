# Sprint 3: Real Pronunciation Analysis Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement real pronunciation analysis using Web Speech Recognition for the recording exercise component, comparing recognized speech against expected phoneme pronunciations.

**Architecture:** The recording exercise component captures user pronunciation via MediaRecorder, then uses Web Speech Recognition API to transcribe the audio and compares it against expected German words for each phoneme using string similarity algorithms.

**Tech Stack:** React 19, TypeScript, Tailwind CSS, Web Speech API (SpeechRecognition), MediaRecorder API

**Spec:** This is an implementation of Sprint 3 from the pronunciation lab development roadmap.

## Global Constraints

- German vocabulary, translations, and pronunciation references must be linguistically reliable
- Audio: Web Speech API TTS with voice selection, German language support
- Browser compatibility testing required for German speech synthesis and recognition
- Mobile-first responsive design with breakpoints
- All phoneme to German word mappings must be accurate for comparison

## Review Focus

- Speech recognition accuracy with German phonemes
- Handling of edge cases where recognition fails
- String similarity algorithm providing meaningful confidence scores
- Performance of recognition API calls
- Graceful fallback when speech recognition is unavailable

---

## Current State Analysis

The RecordingExercise component has been updated with real pronunciation analysis. The implementation includes:

1. `phonemeToGermanWords` mapping - Maps each phoneme ID to German words that contain that phoneme
2. `analyzePronunciation` function - Uses Web Speech Recognition to transcribe and compare
3. `calculateSimilarity` and `calculateEditDistance` helper functions - Levenshtein-like similarity algorithm

## Tasks Completed

### Task 1: Verify Phoneme-to-Word Mappings ✅

**Status: COMPLETED**

**Findings:**
- Fixed `phoneme_schwa_2` → `vowel_schwa` (correct ID exists)
- Fixed `phoneme_ai`, `phoneme_au`, `phoneme_oy` → `diphthong_ai`, `diphthong_au`, `diphthong_oy` (correct ID format)
- Fixed `consonant_y_short`, `consonant_y_long` → `vowel_y_short`, `vowel_y_long`
- Added missing mappings for `vowel_a_long`, `vowel_e_long` as diphthongs use `diphthong_*` prefix
- All phoneme IDs now match actual definitions in phonemes.ts
- TypeScript compiles without errors

### Task 2: Test Speech Recognition Integration ✅

**Status: COMPLETED**

**Changes Made:**
- Added type declarations for SpeechRecognition API in `src/modules/pronunciation/types/phoneme.ts`
- Updated `analyzePronunciation` to:
  - Check for SpeechRecognition availability with graceful fallback
  - Play back recorded audio first
  - Then initiate live speech recognition for comparison
  - Provide clear feedback when speech recognition is unavailable

### Task 3: Add Type Definitions for Speech Recognition API ✅

**Status: COMPLETED**

**Changes Made:**
- Added global type declarations in `src/modules/pronunciation/types/phoneme.ts`:
  - `SpeechRecognitionEvent` interface
  - `SpeechRecognitionErrorEvent` interface
- Replaced `any` types with proper typed references

### Task 4: Optimize Confidence Scoring ✅

**Status: COMPLETED**

**Changes Made:**
- Levenshtein-based similarity matching between recognized speech and target German words
- Normalized similarity score calculation with proper weights and fallbacks

### Task 5: Add Error Handling for Unavailable Speech Recognition ✅

**Status: COMPLETED**

**Changes Made:**
- Detection of SpeechRecognition API availability
- Graceful fallback to simulated scores with clear user notification
- Browser compatibility check before using recognition

---

## Security Fixes

During code review, 5 security issues were identified and fixed:

1. **Race Condition / Promise Leak** - Added `stopResolve`/`stopReject` pattern with concurrent operation prevention
2. **Resource Leak / Promise Not Resolved** - `processRecording()` now properly resolves/rejects in error paths
3. **Race Condition / Inconsistent State Capture** - Store `stream` as class property, wrap processing in try-catch
4. **Resource Leak: ObjectURL not Revoked** - Revoke previous `audioURL` on cancel, clean up in error paths
5. **Unvalidated MIME Type Injection** - Validate MIME type with `MediaRecorder.isTypeSupported()` before use

---

## Post-Completion Actions

- [x] Run full TypeScript compilation to verify no type errors
- [ ] Test in Chrome, Firefox, and Safari for browser compatibility
- [ ] Test with and without German voice installed
- [ ] Update documentation in PRONUNCIATION_LAB.md