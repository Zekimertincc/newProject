# CU<sprint>.<n> — <Feature name>

| | |
| --- | --- |
| **Sprint** | <n> |
| **Status** | Planned / In progress / Done |
| **Layers** | engine / state / ui / scene |
| **Last updated** | YYYY-MM-DD |

## 1. Definition

> **As a** <user>
> **I** <action>
> **So that** <goal>.

| | |
| --- | --- |
| **Preconditions** | What must be true before the feature can run. |
| **Postconditions** | What is true after it succeeds (state, UI, sound). |
| **Control rules** | Numbered rules the code enforces (R1, R2, …). Each must be traceable to code. |
| **Errors** | Codes (E01, E02, …), the trigger, and what the user sees / can do next. |

## 2. Diagrams

### 2.1 Activity diagram

```mermaid
flowchart TD
  start((start)) --> step1["1. ..."]
  step1 --> check{"Condition?"}
  check -- no --> err["E01 ..."]:::error
  check -- yes --> done["..."]:::ok
  done --> stop((end))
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
  User->>UI: ...
  UI->>Engine: ...()
  alt error case
    Engine-->>UI: ...
  end
```

## 3. Implementation

| File | Public API | Responsibility |
| --- | --- | --- |
| `src/...` | `fn(): T` | ... |

Rule → code map: which function enforces R1, R2, …

## 4. Acceptance tests

| ID | Scenario | Expected |
| --- | --- | --- |
| TA… | ... | ... |

## 5. History

| Date | Change |
| --- | --- |
| YYYY-MM-DD | Created |
