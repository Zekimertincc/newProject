# Acid Synth — Documentation

| Document | What it covers |
| --- | --- |
| [Architecture](architecture.md) | Vision, layers, data flow, how audio and visuals stay in sync |
| [Roadmap](sprints/roadmap.md) | The eight sprints from v0 to v1.0, with "done" criteria |
| [Feature dossiers](features/) | One design dossier per feature (use case, rules, errors, diagrams) |
| [Architecture decisions](adr/) | Why we chose what we chose (ADRs) |

## How the docs stay current

Every feature ships with its dossier. A feature is **done** only when:

1. the code works and `npm run lint` + `npx tsc -b` pass,
2. its dossier in `docs/features/` matches the code,
3. `CHANGELOG.md` has a line for it.

Dossiers follow [the template](features/_template.md). Claude Code uses the `feature-dossier` skill (`.claude/skills/feature-dossier/`) to write and update them.
