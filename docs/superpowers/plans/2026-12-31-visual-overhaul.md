# Deutsch Soul Visual Overhaul Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Deutsch Soul UI from a generic SaaS-card interface into a sophisticated, editorial-inspired learning environment using the "Modern Lexicon" design system.

**Architecture:** We will update the global CSS/Theme, introduce high-quality typography via web-safe font-stacking or Google Fonts integration, and move from "shadowy containers" to a refined, whitespace-heavy layout using thin rules for structure.

**Tech Stack:** Tailwind CSS, React, TypeScript.

**Spec:** [docs/superpowers/specs/2026-12-31-design-system-v1-design.md](design-system-v1.md)

## Global Constraints
- Canvas Background: `#F8F6F2`
- Primary Text: `#1A1D1A`
- Brand Accent: `#3A5A40`
- Typography: Serif for Headings, Sans-serif for UI.
- Maximum content width: 600px.

## Review Focus
1. **Typography Loading Failure:** Font fails to load, falling back to system serif/sans. (Test: Check font-family inheritance in CSS)
2. **Color Contrast:** Deep charcoal on warm paper needs WCAG compliance. (Test: Verify contrast ratios in browser tools)
3. **Mobile Readability:** Line length on small screens. (Test: Ensure `max-w-2xl` behavior remains responsive)
4. **Button/Interaction Visuals:** Action elements must look like actions without generic "rounded shadow cards". (Test: Visual inspection)
5. **Dark Mode/Theme Shift:** The app currently defaults to system settings; we must ensure the new "Warm Paper" theme doesn't clash if the user has forced dark mode. (Test: Test in dark mode)

---

### Task 1: Foundation & Typography Overhaul
**Files:**
- Modify: `src/index.css`
- Modify: `tailwind.config.ts` (or `vite.config.ts` if using tailwind plugin)

**Interfaces:**
- Produces: Global CSS variables for `--color-canvas`, `--color-text-main`, `--color-brand`.

- [ ] **Step 1: Configure Theme Variables in `src/index.css`**
- [ ] **Step 2: Add Font Families to Tailwind Theme**
- [ ] **Step 3: Update `body` styles to use new base variables**
- [ ] **Step 4: Commit**

### Task 2: Layout & Header Refinement
**Files:**
- Modify: `src/App.tsx`
- Modify: `src/components/lesson/LessonScreen.tsx`

**Interfaces:**
- Consumes: Theme variables from Task 1.

- [ ] **Step 1: Apply `max-w-[600px]` to main containers**
- [ ] **Step 2: Remove redundant "card" styling (shadows/heavy borders)**
- [ ] **Step 3: Implement 1px hairline rules for section separation**
- [ ] **Step 4: Update Typography classes (font-serif for titles)**
- [ ] **Step 5: Commit**

### Task 3: Interactive Components Overhaul
**Files:**
- Modify: `src/components/lesson/ItemCard.tsx`
- Modify: `src/components/lesson/FeedbackPanel.tsx`
- Modify: `src/components/lesson/exercises/ChoiceExercise.tsx`

**Interfaces:**
- Consumes: Theme colors for interactive states.

- [ ] **Step 1: Replace solid button backgrounds with subtle borders or text-based actions**
- [ ] **Step 2: Adjust feedback colors to match Burnt Brick (`#B8332A`)**
- [ ] **Step 3: Refine button hover states to be subtle and sophisticated**
- [ ] **Step 4: Commit**

---

**Plan complete and saved to `docs/superpowers/plans/2026-12-31-visual-overhaul.md`. Please review the plan. Which execution approach would you prefer?**

- **Subagent-driven** - A fresh subagent implements each task and a fresh reviewer checks it before the next one starts, then a whole-branch review at the end. Most thorough; costs a fresh context per task and per review.
- **Native** - I implement every task myself in this session, the way this harness runs work, then one fresh reviewer on the most capable model checks the whole branch. Cheapest and fastest; no independent review until the end.

For this plan I recommend **Native**, because the tasks are largely CSS/layout adjustments that are easy to verify visually as I go, and the plan provides a clear design specification to follow. Does the plan capture what you want, and which approach should we use?
