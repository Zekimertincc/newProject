# ADR 0004 — Zustand vanilla store for pattern state

- **Status:** Accepted
- **Date:** 2026-11-23

## Context

Both the engine (no React) and the UI/3D scene (React) need to read the pattern. React state cannot be read from outside React, and pushing every audio tick through React would cause re-renders on every 16th note.

## Decision

Keep the pattern in a Zustand store created with `zustand/vanilla`. The engine reads it with `getState()` / `subscribe()`. React binds to the same store with a hook. The 3D scene reads it inside `useFrame` without re-rendering.

## Consequences

- One source of truth, readable from every layer.
- `state/` must stay free of React (enforced by ESLint).
