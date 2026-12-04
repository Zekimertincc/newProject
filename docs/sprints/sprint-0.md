# Sprint 0 — Skeleton

**Goal:** the project is set up, the four layers exist, ESLint guards the layer rules, and the user can press Start and hear a test note.

**Out of scope:** filter, envelopes, knobs, sequencer (Sprint 1 and later).

## Technical tasks

| ID | Task | Done when | Status |
| --- | --- | --- | --- |
| T0.1 | Vite + React + TS project, git, GitHub | `npm run dev` serves the page; pushed to GitHub | Done |
| T0.2 | `engine/`, `state/`, `ui/`, `scene/` folders; `engine/index.ts` as the engine's only door | Folders committed | Done |
| T0.3 | ESLint layer rules | A React import in `engine/` fails `npm run lint` | Done |
| T0.4 | Install Tone.js | Listed in `package.json`, app starts | Done |

## Features

| ID | Feature | Dossier | Status |
| --- | --- | --- | --- |
| CU0.1 | Start audio | [CU-0.1-start-audio](../features/CU-0.1-start-audio.md) | Implemented, acceptance tests pending |
| CU0.2 | Play a test note | [CU-0.2-test-note](../features/CU-0.2-test-note.md) | Implemented, acceptance tests pending |

## Acceptance tests

| ID | Scenario | Expected | Covers |
| --- | --- | --- | --- |
| TA1 | Press Start | Status `ready`; Start shows "Audio Ready" and is disabled; Test note is enabled | CU0.1 |
| TA2 | Look at the page before pressing Start | Test note is disabled | CU0.2 |
| TA3 | Press Start twice quickly | Audio starts once (check the console log) | CU0.1 |
| TA4 | Press Test note | A 0.2 s sawtooth note is heard | CU0.2 |
| TA5 | Press Test note 5 times quickly | No crash, no console errors | CU0.2 |
| TA6 | Import React in an `engine/` file, run `npm run lint` | Lint fails; passes again once removed | T0.3 |
| TA7 | Reload the page | Status back to `idle`; Start needed again | CU0.1 |
| TA8 | Repeat TA1 and TA4 in Safari | Same results | CU0.1, CU0.2 |

## Etaps

Work one etap at a time. After each: lint + `npx tsc -b`, update docs (feature-dossier skill), summary + commit message, then stop.

| Etap | What | Status |
| --- | --- | --- |
| A | CU0.1 fixes: rename `StartButton.tsx`, E02 retry, `pending` cleanup in `startAudio()` | Done |
| B | `engine/testVoice.ts`: `playTestNote()` exactly as the CU0.2 dossier describes; export from `engine/index.ts`; mark the file as temporary | Done |
| C | `ui/TestNoteButton.tsx`: enabled only when status is `ready`; calls `playTestNote()` | Done |
| D | App cleanup (see below) | Done |
| E | Acceptance test checklist (see below) | Checklist written; waiting for Zeki's run |

### Etap D — App cleanup

- `App.tsx` shows only a title ("Acid Synth"), `StartButton` and `TestNoteButton`.
- Remove Vite demo leftovers: the `App.css` import and file, unused files in `src/assets/` (`hero.png`, `react.svg`, `vite.svg`) and any unused files in `public/`.
- Make `index.css` minimal and readable: dark background, readable text, simple button styles. No design work; real design comes later.
- Lint + `npx tsc -b` must pass.

### Etap E — Acceptance test checklist

Do not write code. Turn TA1–TA8 (table above) into a short checklist Zeki runs by hand in the browser: for each test, what to do and what he should see or hear. Include how to verify TA3 in the console and how to run TA6 (temporary React import in `engine/`). After Zeki runs them, mark the features "Done" in their dossiers and here.

### Acceptance checklist (run by hand)

Setup: `npm run dev`, open the URL in Chrome, open DevTools → Console (clear it first). Tick each box when the result matches.

- [ ] **TA2 — before Start.** Load the page, press nothing. *See:* "Start" is enabled, "Test note" is greyed out and does nothing when clicked.
- [ ] **TA1 — press Start.** Click "Start". *See:* the button briefly reads "Starting...", then "Audio Ready" and is greyed out. "Test note" becomes enabled. Console: `Audio status changed to: starting`, then `Audio status changed to: ready`.
- [ ] **TA3 — Start twice quickly.** Reload, clear the console, double-click "Start" as fast as you can. *See:* exactly one `starting` and one `ready` line in the console, never two of each. (The button is disabled while `starting`, and `startAudio()` returns the same `pending` promise if called again.)
- [ ] **TA4 — Test note.** After Start, click "Test note". *Hear:* one short (0.2 s), buzzy sawtooth bass note (A2), at a moderate volume. Turn speakers down before the first try.
- [ ] **TA5 — Test note ×5.** Click "Test note" five times fast. *Hear:* the note retriggers each time. *See:* no red errors and no `playTestNote` warnings in the console; the page keeps working.
- [ ] **TA6 — layer rule.** Add `import 'react'` as the first line of `src/engine/testVoice.ts`, run `npm run lint`. *See:* lint fails with `no-restricted-imports` ("engine/ React bilmez"). Remove the line, run `npm run lint` again. *See:* it passes.
- [ ] **TA7 — reload.** With audio ready, reload the page. *See:* "Start" is enabled again, "Test note" is disabled (status back to `idle`).
- [ ] **TA8 — Safari.** Open the same URL in Safari (Develop → Show JavaScript Console), repeat TA1 and TA4. *See / hear:* same results as in Chrome.

When all boxes are ticked: set CU0.1 and CU0.2 to "Done" in the Features table above and in their dossiers.
