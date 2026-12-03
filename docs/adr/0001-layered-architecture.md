# ADR 0001 — Layered architecture with one-way dependencies

- **Status:** Accepted
- **Date:** 2026-11-23

## Context

The app mixes three very different kinds of code: real-time audio, a React interface and a 3D scene. Audio must stay on time while the UI re-renders, and the 3D scene must react to the music without owning any timing.

## Decision

Split the code into `engine/`, `state/`, `ui/` and `scene/`, with dependencies pointing one way (see [architecture](../architecture.md)). Enforce the rules with ESLint `no-restricted-imports`.

## Consequences

- The engine can be tested and reasoned about without React.
- Adding the 3D scene later does not touch the engine.
- When something breaks, the layer tells you where to look.
- Slight overhead: UI code must go through `engine/index.ts` and subscription hooks instead of touching audio objects directly.
