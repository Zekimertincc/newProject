# CU0.2 — Play a test note

| | |
| --- | --- |
| **Sprint** | 0 |
| **Status** | Implemented, acceptance tests pending (temporary feature, removed in Sprint 1) |
| **Layers** | engine, ui |
| **Last updated** | 2026-12-04 |

## 1. Definition

> **As a** user
> **I** press the "Test note" button
> **So that** I can hear that the audio chain works end to end.

| | |
| --- | --- |
| **Preconditions** | CU0.1 done: audio status is `ready`. |
| **Postconditions** | A 0.2 s sawtooth note played and ended. Status is still `ready`. The button can be pressed again. |
| **Control rules** | **R1** The note plays only when status is `ready`. The button is disabled otherwise, and the engine checks again. |
| | **R2** The note is scheduled slightly ahead on the audio clock: `Tone.now()` is the context time plus Tone's `lookAhead`, not "right now". |
| | **R3** Default note A2, duration 0.2 s, volume −12 dB (safe for ears and speakers). |
| | **R4** One `Tone.Synth` instance, created lazily on the first call (so no Tone node exists before the user click). Rapid presses retrigger it; this is accepted in Sprint 0. |
| | **R5** Temporary: replaced by the real 303 voice in Sprint 1. |
| **Errors** | **E03** Called while not `ready` → no sound, `console.warn`, returns `false`, no crash. |

## 2. Diagrams

### 2.1 Activity diagram

```mermaid
flowchart TD
  start((start)) --> press["1. Press Test note"]
  press --> ready{"Status<br/>ready?"}
  ready -- no --> e03["E03<br/>warn, return false"]:::error
  ready -- yes --> synth{"Synth<br/>created?"}
  synth -- no --> create["Create saw synth<br/>−12 dB, to speakers"]
  create --> play
  synth -- yes --> play["2. triggerAttackRelease<br/>A2, 0.2 s, Tone.now()"]:::ok
  play --> stop((end))
  classDef error fill:#fde2e2,stroke:#c0392b
  classDef ok fill:#e2f5e2,stroke:#2e7d32
```

### 2.2 Sequence diagram

```mermaid
sequenceDiagram
  actor User
  participant UI as ui/ (React)
  participant Engine as engine/
  participant Tone as Tone.js
  User->>UI: press Test note
  UI->>Engine: playTestNote('A2', 0.2)
  alt status is not ready
    Engine-->>UI: false + console warning (E03)
  else status is ready
    Engine->>Tone: schedule the note at Tone.now()
    Tone->>Tone: play 0.2 s sawtooth
    Engine-->>UI: true
  end
```

## 3. Implementation

| File | Public API | Responsibility |
| --- | --- | --- |
| `src/engine/testVoice.ts` | `playTestNote(note = 'A2', durationSec = 0.2): boolean` | R1–R4, E03 |
| `src/engine/index.ts` | re-exports `playTestNote` | |
| `src/ui/TestNoteButton.tsx` | `TestNoteButton()` | Enabled only when status is `ready`; `onClick` calls `playTestNote()` |
| `src/App.tsx` | `App()` | Renders the title, `StartButton` and `TestNoteButton` |

**Rule → code map**

- **R1:** `TestNoteButton` sets `disabled` when `useAudioStatus()` is not `ready`; `playTestNote()` checks `getAudioStatus()` again.
- **R2:** `playTestNote()` passes `Tone.now()` as the start time of `triggerAttackRelease`.
- **R3:** default parameters `note = 'A2'`, `durationSec = 0.2`; `getSynth()` creates the synth with a `sawtooth` oscillator and `volume: -12`, connected with `toDestination()`.
- **R4:** module variable `synth` (private to `testVoice.ts`), filled by `getSynth()` on the first call.
- **R5:** `testVoice.ts` is self-contained; Sprint 1 deletes it and its export.
- **E03:** `playTestNote()` returns `false` with `console.warn` when the status is not `ready`.

## 4. Acceptance tests

| ID | Scenario | Expected |
| --- | --- | --- |
| TA2 | Before pressing Start | Test note is disabled |
| TA4 | Press Test note | A 0.2 s sawtooth note is heard |
| TA5 | Press it 5 times quickly | No crash, no console errors |
| TA8 | TA4 in Safari | Same result |

## 5. History

| Date | Change |
| --- | --- |
| 2026-12-03 | Dossier created (feature planned) |
| 2026-12-04 | Implemented: `playTestNote()` in `testVoice.ts` (etap B), `TestNoteButton` wired into `App` (etap C) |
