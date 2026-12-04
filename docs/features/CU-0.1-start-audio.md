# CU0.1 — Start audio

| | |
| --- | --- |
| **Sprint** | 0 |
| **Status** | Implemented (manual acceptance tests pending) |
| **Layers** | engine, ui |
| **Last updated** | 2026-12-03 |

## 1. Definition

> **As a** user
> **I** press the Start button
> **So that** the browser unlocks audio and the synth is ready to play.

| | |
| --- | --- |
| **Preconditions** | Page loaded. Audio status is `idle` (or `error` after a failed attempt). |
| **Postconditions** | Tone's audio context is `running`. Engine status is `ready`. Start shows "Audio Ready" and is disabled. Test note is enabled. |
| **Control rules** | **R1** Audio starts only inside a user click: `startAudio()` is called straight from the click handler, never from `useEffect`. |
| | **R2** One audio context for the whole app. Calling `startAudio()` when `ready` returns immediately. |
| | **R3** A call made while starting does not start again; it awaits the start already in progress. |
| | **R4** Status transitions: `idle` → `starting` → `ready` or `error`; `error` → `starting` (retry). |
| **Errors** | **E01** Web Audio not supported → "Your browser does not support Web Audio API.", Start stays disabled. |
| | **E02** Start failed (context not `running`, or `Tone.start()` threw) → status `error`, message "Could not start audio. Please try again.", Start shows "Retry" and is enabled. |

## 2. Diagrams

### 2.1 Activity diagram

```mermaid
flowchart TD
  start((start)) --> open["1. Open the page"]
  open --> press["2. Press Start"]
  press --> supported{"Web Audio<br/>supported?"}
  supported -- no --> e01["E01<br/>Web Audio not supported"]:::error
  e01 --> e01r["Use another browser<br/>(flow ends)"]
  supported -- yes --> already{"Already started<br/>or starting?"}
  already -- yes --> reuse["No new context<br/>return the existing result"]
  already -- no --> starting["3. Status: starting<br/>Tone.start()"]:::ok
  starting --> running{"Context<br/>running?"}
  running -- no --> e02["E02<br/>Could not start audio"]:::error
  e02 --> e02r["Status: error<br/>↺ retry from step 2"]
  running -- yes --> ready["4. Status: ready"]:::ok
  ready --> buttons["5. Update buttons<br/>Start disabled · Test note enabled"]
  buttons --> stop((end))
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
  User->>UI: press Start
  UI->>Engine: startAudio()
  Engine->>Engine: status = starting
  Engine->>Tone: Tone.start()
  Tone-->>Engine: context running
  Engine->>Engine: status = ready
  Engine-->>UI: onAudioStatusChange('ready')
  UI-->>User: "Audio Ready" · Test note enabled
  alt context not running / Tone.start() threw
    Engine-->>UI: status = error (E02)
    UI-->>User: "Could not start audio" · Retry enabled
  end
```

## 3. Implementation

| File | Public API | Responsibility |
| --- | --- | --- |
| `src/engine/audio.ts` | `type AudioStatus` | `'idle' \| 'starting' \| 'ready' \| 'error'` |
| | `isWebAudioSupported(): boolean` | E01 check (`AudioContext` or `webkitAudioContext` on `window`) |
| | `startAudio(): Promise<AudioStatus>` | Starts Tone; enforces R2–R4 |
| | `getAudioStatus(): AudioStatus` | Current status |
| | `onAudioStatusChange(listener): () => void` | Subscribe; the returned function unsubscribes |
| `src/engine/index.ts` | re-exports the above | The engine's only door |
| `src/ui/useAudioStatus.ts` | `useAudioStatus(): AudioStatus` | Binds the engine status to React via `useSyncExternalStore` |
| `src/ui/StartButton.tsx` | `StartButton()` | Label, disabled state and message derived from status (no React state). `ready`: "Audio Ready", disabled, no message. `error`: "Retry", enabled, E02 message |

**Rule → code map**

- **R1:** `StartButton`'s `onClick` calls `startAudio()` directly.
- **R2:** `startAudio()` returns early when `status === 'ready'`.
- **R3:** the in-flight start is kept in the module variable `pending`; a second call returns it. `startAudio()` clears `pending` in its own `finally`, after the assignment, so a synchronous throw from `Tone.start()` cannot leave `pending` stuck on a finished promise (which would block retry).
- **R4:** only `setStatus()` (private to `audio.ts`) changes the status, and it notifies every listener. Retry from `error` works because `StartButton` stays enabled in `error` and `pending` is `null` again.
- **E01:** `StartButton` checks `isWebAudioSupported()` and disables itself with the E01 message.
- **E02:** `doStart()` sets `error` when the context is not `running` or `Tone.start()` throws; `StartButton` shows "Retry" (enabled) and the E02 message.

## 4. Acceptance tests

| ID | Scenario | Expected |
| --- | --- | --- |
| TA1 | Press Start | Status `ready`, Start shows "Audio Ready" and is disabled, Test note enabled |
| TA3 | Press Start twice quickly | Audio starts once (console log) |
| TA7 | Reload the page | Status back to `idle` |
| TA8 | TA1 in Safari | Same result |

## 5. History

| Date | Change |
| --- | --- |
| 2026-11-23 | Engine (`audio.ts`) written by hand |
| 2026-11-24 | `useAudioStatus` and `StartButton` written |
| 2026-12-03 | Dossier moved into the repo, translated to English |
| 2026-12-03 | Sprint 0 fixes: `StartButton.tsx` renamed (PascalCase); E02 state enabled as "Retry" with the E02 message; no message in `ready`; `pending` cleanup moved from `doStart()` into `startAudio()`; `audio.ts` comments translated to English |
