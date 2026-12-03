# ADR 0002 — Tone.js for infrastructure, our own 303 voice

- **Status:** Accepted
- **Date:** 2026-11-23

## Context

Raw Web Audio would mean writing a lookahead scheduler, visual sync and audio export from scratch. Tone.js provides all of these. But Tone's ready-made synths (e.g. `MonoSynth`) give a generic acid sound, and the character of a 303 lives in details like accent, slide and the filter envelope.

## Decision

- Use Tone.js for **infrastructure**: `Transport` (scheduling, BPM, swing), `Draw` (visual sync), `Recorder` and `Offline` (export), and Tone's drum synths at first.
- Build the **303 voice ourselves** from Tone nodes (oscillator → filter → VCA). Do not use `MonoSynth` for it.

## Consequences

- Scheduling and export come almost for free.
- The sound stays ours, and so does the learning.
- `engine/` depends on Tone; swapping Tone out later only touches `engine/`.
