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
| CU0.2 | Play a test note | [CU-0.2-test-note](../features/CU-0.2-test-note.md) | To do |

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
