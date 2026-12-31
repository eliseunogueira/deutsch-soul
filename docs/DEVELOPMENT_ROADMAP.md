# DEVELOPMENT_ROADMAP.md
## Deutsch Soul | Product and Technical Execution Plan

## 1. Purpose

This roadmap defines how to build Deutsch Soul incrementally.

The product is a personal German-learning application for Brazilian Portuguese speakers. It combines contextual lessons, pronunciation support, audio, interactive practice and progress tracking.

The priority is to validate a genuinely useful learning experience before expanding the application.

## 2. Development Principles

- Inspect the existing repository before making changes.
- Reuse proven components and patterns where appropriate.
- Keep the first version small and functional.
- Separate lesson content from interface code.
- Keep the application modular and maintainable.
- Avoid unnecessary dependencies, infrastructure and premature backend development.
- Validate language content as carefully as software.
- Test browser support before relying on speech features.
- Do not build all 90 days of content before validating the first lesson.

## 3. Suggested Technical Direction

Preferred starting stack:

- React for the interface.
- TypeScript for application code and data models.
- Zustand for shared application state, if needed.
- Browser local storage for initial persistence.
- Web Speech API for speech synthesis and recognition where supported.
- A curated audio source or verified recordings for dependable German pronunciation.

The exact stack must be confirmed after inspecting the existing repository. Do not replace an existing working architecture without a clear reason.

### Technical constraints

- Browser speech synthesis voices vary by operating system and browser.
- A German voice may not be installed or available.
- Speech recognition support and language accuracy vary.
- Speech-to-text output does not by itself provide reliable phonetic scoring.
- Provide a graceful fallback when a speech feature is unavailable.
- Do not claim that a learner's pronunciation has been accurately scored unless the implementation genuinely supports that claim.

## 4. Development Phases

### Phase 0: Repository inspection and planning

Tasks:
- Inspect the current repository, framework, scripts and folder structure.
- Identify reusable components and existing speech functionality.
- Check current build and deployment process.
- Identify technical risks and missing dependencies.
- Propose a minimal architecture and implementation plan.

Deliverables:
- Short repository assessment.
- Proposed folder structure.
- Confirmed first milestone.
- List of technical assumptions and risks.

Exit criteria:
- The implementation plan fits the actual repository.
- No existing useful functionality is discarded without justification.

### Phase 1: Learning model and content structure

Tasks:
- Define a typed lesson and learning-item data model.
- Define how German text, Portuguese translation, pronunciation guide, IPA, audio and explanations are stored.
- Define exercise types and answer formats.
- Create one complete demonstration lesson.
- Validate all German content and pronunciation references.

Suggested conceptual data fields:

- `id`
- `title`
- `level`
- `objective`
- `context`
- `items`
- `exercises`
- `reviewItems`

Each learning item may contain:

- `german`
- `portuguese`
- `pronunciationApproximation`
- `ipa`
- `audioSource`
- `vocabularyNotes`
- `grammarNotes`
- `usageNotes`

These are conceptual fields. Adapt naming and structure to the repository's conventions.

Deliverables:
- Typed content model.
- One complete demonstration lesson.
- Content validation checklist.

Exit criteria:
- The lesson can be represented without hardcoding its content into UI components.
- Required fields and optional fields are clearly distinguished.

### Phase 2: Minimum viable lesson experience

Tasks:
- Build the lesson screen.
- Display German, Portuguese and pronunciation guidance clearly.
- Add optional IPA display.
- Add audio playback and replay.
- Add vocabulary and grammar explanations.
- Add navigation between lesson items.
- Ensure the interface works on desktop and mobile layouts.

Deliverables:
- One complete, usable lesson.
- Reliable audio fallback behaviour.
- Basic responsive interface.

Exit criteria:
- A beginner can complete the lesson without external instructions.
- Audio and text remain synchronised and understandable.
- Missing browser voices do not break the lesson.

### Phase 3: Interactive exercises

Tasks:
- Implement recognition exercises.
- Implement sentence ordering or completion.
- Implement listening comprehension.
- Implement basic writing or translation prompts.
- Add speaking practice where browser support permits.
- Provide specific feedback and allow retry.

Deliverables:
- A small set of working exercise types.
- Basic answer evaluation.
- Clear feedback states.

Exit criteria:
- Exercises test the lesson's actual learning objectives.
- Incorrect answers produce useful feedback.
- Speaking functionality does not overstate its assessment accuracy.

### Phase 4: Progress and review

Tasks:
- Track lesson completion.
- Record exercise attempts and outcomes.
- Persist progress locally.
- Implement a basic review queue.
- Introduce simple spaced-repetition intervals.
- Display a clear progress summary.

Deliverables:
- Persistent learner progress.
- Review workflow.
- Basic progress view.

Exit criteria:
- Progress survives a page reload.
- Previously learned material can be reviewed.
- The review queue prioritises items needing practice.

### Phase 5: Curriculum expansion

Tasks:
- Use the validated lesson template to create additional lessons.
- Organise content into the three 90-day phases.
- Add cumulative reviews.
- Add short dialogues and contextual conversations.
- Review language accuracy and difficulty progression.

Deliverables:
- A structured initial curriculum.
- Consistent lesson quality.
- Clear links between lessons and review material.

Exit criteria:
- New lessons can be added through content data rather than major code changes.
- The curriculum progresses coherently.
- Content is checked before publication.

### Phase 6: Polish and evaluation

Tasks:
- Test across supported browsers and devices.
- Improve accessibility and keyboard navigation.
- Review performance and error handling.
- Test local progress persistence.
- Gather feedback from actual learning sessions.
- Fix usability and pedagogical problems before adding advanced features.

Deliverables:
- Stable initial release.
- Known limitations documented.
- Prioritised next-iteration backlog.

Exit criteria:
- A learner can start, complete and review lessons reliably.
- Core learning tasks work on the intended devices.
- Known limitations are visible and do not mislead the learner.

## 5. First Milestone: One Complete Lesson

Do not start by building the entire application.

The first milestone is one complete German lesson that demonstrates the product's core learning loop:

1. Present a useful German expression.
2. Show its natural Portuguese meaning.
3. Provide a clearly labelled pronunciation approximation.
4. Offer reliable German audio.
5. Explain relevant vocabulary or grammar.
6. Ask the learner to complete a short exercise.
7. Ask the learner to recall the expression without seeing the answer.

Test this lesson with real use before expanding the curriculum.

## 6. Suggested Project Structure

Adapt this structure to the existing repository rather than forcing a rewrite.

```text
src/
  app/
  components/
    lesson/
    audio/
    exercises/
    progress/
  data/
    lessons/
  features/
    learning/
    review/
    speech/
  store/
  types/
  utils/

docs/
  PROJECT_CONTEXT.md
  LEARNING_METHODOLOGY.md
  DEVELOPMENT_ROADMAP.md
```

Keep lesson content separate from presentation. Keep speech functionality isolated so it can be tested and replaced independently.

## 7. Prioritisation

### Must have for the first usable version
- One complete lesson.
- German and Portuguese text.
- Pronunciation approximation.
- Reliable audio playback.
- At least one meaningful exercise.
- Basic lesson completion state.

### Should have after validation
- Multiple exercise types.
- Local progress persistence.
- Review queue.
- More lessons and curriculum navigation.
- Speaking practice with clear limitations.

### Later enhancements
- More sophisticated spaced repetition.
- Detailed pronunciation assessment.
- User accounts and cloud synchronisation.
- Teacher or tutor tools.
- Analytics and adaptive learning.
- Additional languages or learner profiles.

Do not implement later enhancements until there is evidence they solve a real problem.

## 8. AI Developer Working Protocol

For every development task, the AI must:

1. Read `PROJECT_CONTEXT.md`, `LEARNING_METHODOLOGY.md` and this roadmap.
2. Inspect relevant existing files before editing.
3. State briefly what it intends to change and why.
4. Make the smallest coherent implementation.
5. Run available checks, such as type checking, tests and build.
6. Report changed files, validation results and known limitations.
7. Update documentation when architecture or project decisions change.

Do not invent completed functionality. Do not silently remove features. Ask for clarification when a decision could materially change the architecture or learning experience.

## 9. Definition of Done

A feature is complete only when:

- It meets the stated requirement.
- It fits the existing architecture.
- It works in the intended user flow.
- Relevant error and unsupported-browser states are handled.
- German learning content is accurate.
- Available checks have been run.
- Limitations are documented.

## 10. Product Success Principle

The measure of success is not the number of screens, animations or features.

The measure is whether a learner can consistently understand, hear, pronounce, remember and use German more independently.

**Build the smallest useful learning experience first. Validate it through real study. Expand only when the evidence justifies it.**
