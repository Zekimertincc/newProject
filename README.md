# Acid Synth

A browser-based acid music tool: a 303-style bass synth, a drum machine and a 16-step sequencer, with a 3D scene that moves in sync with the music. Make a beat, share it as a link, export it as audio. No account, no backend.

> **Status:** early development (Sprint 0 of 8). See the [roadmap](docs/sprints/roadmap.md).
> "Acid Synth" is a working name. This project is not affiliated with Roland or Behringer.

## Run it locally

```bash
npm install
npm run dev
```

Open the address Vite prints (usually http://localhost:5173) and press **Start**. Browsers only allow audio after a click.

## Tech

Vite · React · TypeScript · [Tone.js](https://tonejs.github.io/) · Zustand · React Three Fiber

## Documentation

- [Architecture](docs/architecture.md): layers, data flow, how audio and visuals stay in sync
- [Roadmap](docs/sprints/roadmap.md)
- [Feature dossiers](docs/features/): one design dossier per feature
- [Architecture decisions](docs/adr/)

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).
