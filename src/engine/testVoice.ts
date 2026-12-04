import * as Tone from 'tone'
import { getAudioStatus } from './audio'

// CU0.2: a temporary test voice. Replaced by the real 303 voice in Sprint 1 (R5).

// R4: one synth for the whole app, created on the first call (not at import time,
// because creating Tone nodes before the user click would warn about a suspended context).
let synth: Tone.Synth | null = null

function getSynth(): Tone.Synth {
  if (!synth) {
    // R3: sawtooth at −12 dB, straight to the speakers.
    synth = new Tone.Synth({ oscillator: { type: 'sawtooth' }, volume: -12 }).toDestination()
  }
  return synth
}

// Plays one short note. Returns true if the note was scheduled, false if not (E03).
export function playTestNote(note = 'A2', durationSec = 0.2): boolean {
  // R1 + E03: the engine checks again, even though the button is disabled.
  if (getAudioStatus() !== 'ready') {
    console.warn('playTestNote: audio is not ready, press Start first.')
    return false
  }
  // R2: Tone.now() is the audio clock plus Tone's small lookAhead,
  // so the note is scheduled slightly in the future, not "right now".
  getSynth().triggerAttackRelease(note, durationSec, Tone.now())
  return true
}
