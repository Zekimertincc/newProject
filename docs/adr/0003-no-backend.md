# ADR 0003 — No backend for v1.0

- **Status:** Accepted
- **Date:** 2026-11-23

## Context

Saving and sharing beats could use accounts and a server, but that adds hosting, auth and a database before the core instrument even exists.

## Decision

v1.0 is frontend-only:

- **Save:** pattern as JSON in `localStorage`.
- **Share:** pattern encoded in the URL hash. Opening the link loads the beat.
- **Export:** rendered in the browser (`Tone.Recorder`, `Tone.Offline`).
- **Deploy:** static hosting.

## Consequences

- Nothing to run or pay for; anyone can self-host by serving `dist/`.
- The pattern format needs a version number so old links keep working.
- A public gallery or accounts would need a new ADR and a small API (listed under "Later" in the roadmap).
