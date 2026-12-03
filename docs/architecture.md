# Architecture

Acid Synth is a browser-only music tool: a 303-style acid bass synth, a drum machine and a 16-step sequencer, with a 3D scene that visualises the music in sync with the sound. Patterns can be saved, shared as a link and exported as audio. There is no backend.

## Layers

The code is split into four layers. Dependencies point one way only.

```mermaid
flowchart TB
  ui["ui/ — React 2D interface<br/>grid, knobs, transport"]
  scene["scene/ — R3F 3D scene<br/>one visual layer per track"]
  state["state/ — Zustand vanilla store<br/>pattern: BPM, tracks, steps"]
  engine["engine/ — audio engine<br/>Tone.js, 303 voice, drums, scheduler"]
  out(["Speakers / export"])

  ui -- "edits pattern" --> state
  ui -- "Start, play/stop" --> engine
  state -- "read on every tick" --> engine
  state -- "read in useFrame" --> scene
  engine -. "step events (Draw)" .-> ui
  engine -. "step events (Draw)" .-> scene
  engine --> out
```

| Layer | May import | Must not import |
| --- | --- | --- |
| `engine/` | `state/`, `tone` | React, `ui/`, `scene/` |
| `state/` | `zustand/vanilla` | React, `engine/`, `ui/`, `scene/` |
| `ui/` | `engine/` (via `engine/index.ts` only), `state/`, React | — |
| `scene/` | `engine/` (via `engine/index.ts` only), `state/`, React, R3F | — |

These rules are enforced by ESLint (`no-restricted-imports` in `eslint.config.js`). A lint error means the architecture was about to break: fix the import, never loosen the rule.

## Key principles

- **`engine/index.ts` is the engine's only door.** Anything not re-exported there stays private.
- **Audio never flows through React state.** Re-rendering on every 16th note would stutter the audio. The UI subscribes to the engine with `useSyncExternalStore`; the 3D scene reads in `useFrame`.
- **Audio starts only from a user click.** Browsers block audio until a user gesture (autoplay policy), so `startAudio()` is called straight from a click handler.
- **Two clocks, one source of truth.** Sound is scheduled ahead on the audio clock (`Tone.Transport`); visuals are drawn on the screen clock (`requestAnimationFrame`). Visuals never guess the current step: they react to the step events the engine emits through `Tone.Draw`, which fire in sync with the sound. See ["A Tale of Two Clocks"](https://web.dev/articles/audio-scheduling).

## Audio chain (303 voice, from Sprint 1)

```mermaid
flowchart LR
  osc["Oscillator<br/>saw / square<br/>(always running)"] --> filt["Low-pass filter<br/>cutoff, resonance,<br/>filter envelope"]
  filt --> vca["VCA (gain)<br/>amp envelope, accent"]
  vca --> master["Master"] --> out(["Output / Recorder"])
```

- The oscillator runs continuously; the VCA opens and closes for each note. This is what makes **slide** possible: the pitch glides to the next note without retriggering the envelopes.
- **Accent** makes a step louder and opens the filter envelope harder.

## Data model (from Sprint 2)

A **pattern** holds BPM, swing and a list of **tracks**; each track holds 16 **steps**. The model is layered from day one, even when there is only one synth track.

| Object | Fields |
| --- | --- |
| Pattern | version, name, BPM, swing, tracks |
| Synth track | waveform, cutoff, resonance, env mod, decay, accent amount, scale, 16 steps |
| Synth step | on, note, octave, accent, slide |
| Drum track | instrument, volume, 16 steps |
| Drum step | on, velocity |

The store holds *what will play*. *What is playing now* (current step, transport state) belongs to the engine, which publishes it as events.
