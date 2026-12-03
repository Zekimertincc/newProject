# Acid Synth — guide for Claude

A browser-based music tool: a 303-style acid bass synth, a drum machine and a 16-step sequencer, with a 3D scene (React Three Fiber) that visualises the music in sync with the sound. Save, share by link and export, with no backend. The project is going to be open source.

Start with `docs/README.md`: architecture, roadmap, feature dossiers and ADRs live in `docs/`.

## How we work (important)

- **You (Claude) write the code; Zeki reads every line.** The goal is working code *and* Zeki understanding it. Each sprint ends with an exam on the code.
- **Work etap by etap.** Do the etap the prompt asks for, then STOP. Do not move to the next etap until Zeki says "continue".
- **At the end of every etap:**
  1. Run `npm run lint` and `npx tsc -b`; both must pass.
  2. Update the feature's dossier with the `feature-dossier` skill (`.claude/skills/feature-dossier/`), plus the sprint file and `CHANGELOG.md`.
  3. Write a short summary: which files changed, what is in each, and why. If you used a concept that may be new (e.g. `useSyncExternalStore`, a Tone method), explain it in a sentence or two. Do not skip explanations to save words: they are how Zeki learns.
  4. Suggest a commit message. Zeki commits; do not run `git commit` or `git push`.
- **No AI signature in commits.** Never add `Co-Authored-By: Claude …`, "Generated with Claude Code" or any similar line, neither to suggested messages nor to real commits.
- If you had to assume something, say so at the top of your summary.

## Definition of done

A feature or etap is done only when:

1. the code works and `npm run lint` + `npx tsc -b` pass,
2. its dossier in `docs/features/` matches the code,
3. `CHANGELOG.md` has a line for it.

## Coding rules (Karpathy)

1. **Think before coding.** If something is unclear, ask first.
2. **Simplicity first.** Write no more than what was asked; no premature abstraction.
3. **Surgical changes.** Touch only the files and functions that are part of the task. If something nearby looks wrong, mention it; do not quietly fix it.
4. **Goal-driven.** Each etap has a "done" criterion in `docs/sprints/`; verify against it.

## Stack

- Vite + React 19 + TypeScript
- Audio: Tone.js for infrastructure (Transport, Draw, Recorder, Offline). The 303 voice is built from Tone nodes; Tone's `MonoSynth` is not used for it. See `docs/adr/0002-tonejs-hybrid.md`.
- State: Zustand vanilla store (`zustand/vanilla`), from Sprint 2
- 3D: React Three Fiber + drei, from Sprint 6
- No backend: `localStorage` for saving, URL hash for sharing

## Architecture: layers

```
src/
  engine/  → audio engine: Tone, synth, drums, scheduler. NO React.
  state/   → pattern data (Zustand vanilla store). NO React, NO other layer.
  ui/      → React 2D interface. Writes to the store, calls engine functions.
  scene/   → R3F 3D scene. Read-only (store + engine events).
```

- Dependencies point one way: `ui/`, `scene/` → `engine/`, `state/`; `engine/` → `state/`; `state/` → nothing.
- `ui/` and `scene/` import the engine ONLY through `engine/index.ts` (`'../engine'`). Anything not re-exported there stays private.
- These rules are enforced by `no-restricted-imports` in `eslint.config.js`. Never fix a lint error by loosening the rule.
- Audio ticks never flow through React state. The UI reads engine state with `useSyncExternalStore` (see `src/ui/useAudioStatus.ts`).
- Audio starts only from a user click: `startAudio()` is called straight from a click handler, never from `useEffect`.

Full details: `docs/architecture.md`.

## Existing code

- `src/engine/audio.ts` was written by hand by Zeki. Ask before changing its behaviour; keep its style.
- `src/ui/useAudioStatus.ts` and `src/ui/startButton.tsx` were also written by Zeki.

## Commands

- `npm run dev`: dev server
- `npm run lint`: ESLint (includes layer rules)
- `npx tsc -b`: type check

## Conventions

- Commit messages start with the sprint: `S0: ...`, `S1: ...`
- English everywhere: UI text, code comments, docs, commits. (Some older comments are in Turkish; translate them only when you touch that code.)
- Component files are PascalCase (`StartButton.tsx`); other files camelCase.
