# Contributing

Thanks for your interest! The project is young, so the rules are short.

## Before you code

1. Read [docs/architecture.md](docs/architecture.md). The layer rules matter: `engine/` never imports React, `state/` imports no other layer, and the UI talks to the engine only through `src/engine/index.ts`. ESLint enforces this.
2. Check the [roadmap](docs/sprints/roadmap.md) and open an issue before starting anything big.

## While you code

- `npm run lint` and `npx tsc -b` must pass.
- Keep changes focused: one feature or fix per pull request.
- English everywhere: code, comments, UI text, commits.

## Docs are part of the change

A feature is done only when:

1. the code works and lint + type check pass,
2. its dossier in `docs/features/` matches the code (copy [the template](docs/features/_template.md) for a new feature),
3. `CHANGELOG.md` has a line under **Unreleased**.

A new architectural choice gets an ADR in `docs/adr/`.

## Commit messages

Start with the sprint number: `S1: add filter envelope`.

## Using an AI assistant

The repo includes `CLAUDE.md` and a `feature-dossier` skill in `.claude/skills/` for Claude Code. Other assistants are welcome; the same rules apply to the code they produce.
