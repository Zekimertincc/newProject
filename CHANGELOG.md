# Changelog

All notable changes are listed here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## Unreleased

### Added

- Project skeleton: Vite + React + TypeScript, four-layer structure (`engine/`, `state/`, `ui/`, `scene/`).
- ESLint rules enforcing the layer boundaries.
- Audio engine start (CU0.1): `startAudio()` with status tracking (`idle`, `starting`, `ready`, `error`), single audio context, and error handling.
- `useAudioStatus` hook and Start button.
- Documentation: architecture, ADRs 0001–0004, roadmap, Sprint 0 plan, feature dossiers CU0.1 and CU0.2, dossier template.
- `CLAUDE.md` and the `feature-dossier` skill for Claude Code.
