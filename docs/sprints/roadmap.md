# Roadmap

Eight sprints, Sprint 0 to Sprint 7. Sprint 3 completes **v0.1** (a playable acid line); Sprint 7 completes **v1.0**. Each sprint builds on the previous one, so the order does not change. A sprint is closed only when its "done" criteria pass, and it ends with a short screen recording of the result.

| Sprint | Goal | Done when |
| --- | --- | --- |
| **0 — Skeleton** | Project set up, Start button plays one test note | Start plays a note; a second click does not create a second audio context |
| **1 — 303 voice** | A single triggered note sounds like acid | Low cutoff + high env mod gives the familiar "squelch" |
| **2 — Sequencer core** | 16-step pattern loops and is editable while playing | A step switched on is heard on the next loop; the grid highlight stays in sync |
| **3 — Accent & slide (v0.1)** | The 303's signature features work | Accent hits harder; slide glides without retriggering; pattern survives reload |
| **4 — Drum machine** | Synth and drums play together | Bass line and a full drum pattern loop in sync |
| **5 — Intuitive tools** | Non-musicians can make something good | Randomize ten times in a row: most results sound like music |
| **6 — 3D scene** | Music is visualised in 3D, in sync | The kick's visual fires with the kick; 60 fps without audio glitches |
| **7 — Save, share, export (v1.0)** | Beats can leave the app | A friend opens the link and hears the same beat; exported file plays anywhere |

Detailed plans: [Sprint 0](sprint-0.md). Later sprints get their own file when they start.

## Later (not before v1.0)

- More realistic 303 filter (own AudioWorklet)
- Distortion and effects (WaveShaper, delay, reverb)
- Multiple patterns, chaining, song mode
- MIDI out (Web MIDI)
- Accounts and a public gallery (small Fastify + Postgres API, self-hosted)
- Mobile-specific UI
- Sample loading
