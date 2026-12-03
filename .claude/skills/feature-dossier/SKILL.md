---
name: feature-dossier
description: Write or update a feature's design dossier in docs/features/ (use case, rules, errors, Mermaid activity + sequence diagrams, rule-to-code map). Use whenever a feature is added, its behaviour changes, or a sprint etap that touches a feature is finished.
---

# Feature dossier

Every feature in Acid Synth has a design dossier in `docs/features/`. The dossier and the code must always agree: a feature is not done until its dossier matches the code.

## When to use

- A new feature (a new `CU<sprint>.<n>`) is started or finished.
- A feature's behaviour, rules, errors or public API change.
- At the end of any etap that touched a feature's code.

## Steps

1. **Find or create the file.** Name: `docs/features/CU-<sprint>.<n>-<kebab-name>.md`. For a new one, copy `docs/features/_template.md`. Feature IDs come from `docs/sprints/sprint-<n>.md`.
2. **Read the code first.** Every rule (R1, R2, …), error (E01, …) and API row must describe what the code actually does now. If code and plan disagree, document the code and point out the gap in your summary to the user. Never describe behaviour that does not exist yet as if it did; mark it "planned".
3. **Fill or update each section:**
   - **Definition:** "As a / I / So that" + the four-row table (preconditions, postconditions, control rules, errors). Errors keep their codes across the whole project; never reuse a code for a different error.
   - **Activity diagram** (`flowchart TD`): numbered user steps, decisions as `{"…?"}`, error nodes with `:::error`, state changes with `:::ok`, a retry note on each error branch.
   - **Sequence diagram** (`sequenceDiagram`): participants are layers (`ui/`, `engine/`, `state/`, `scene/`, `Tone.js`). Calls `->>`, returns `-->>`, error paths in `alt`.
   - **Implementation:** file, public API signature, responsibility. Then the **rule → code map**: which function enforces each rule.
   - **Acceptance tests:** the TA rows from the sprint file that cover this feature.
   - **History:** add one dated row describing the change.
4. **Update the header table** (status, last updated date).
5. **Update `docs/sprints/sprint-<n>.md`**: the feature's status column.
6. **Add a line to `CHANGELOG.md`** under `Unreleased` (Added / Changed / Fixed).
7. **Check the architecture doc.** If the change adds a layer dependency, a new engine export or a new principle, update `docs/architecture.md`. A new architectural choice gets an ADR in `docs/adr/` (next number, same format).

## Writing rules

- English, short sentences, present tense ("The engine returns…").
- Match the code's names exactly (function names, status values, file paths).
- Mermaid labels: wrap labels that contain `()`, `:`, `?`, `/` or `'` in double quotes; use `<br/>` for line breaks; keep node IDs short and ASCII. Never use Mermaid keywords as node IDs (`click`, `end`, `style`, `class`, `subgraph`, `graph`): they break the diagram.
- Do not paste code into the dossier; describe it and point to the file.
- Diagrams show intent at a glance; keep each under ~15 nodes. Split a bigger flow into two diagrams.
