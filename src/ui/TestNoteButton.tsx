import { playTestNote } from '../engine'
import { useAudioStatus } from './useAudioStatus'

// CU0.2: plays the test note. Enabled only when audio is ready (R1).
export function TestNoteButton() {
  const status = useAudioStatus()

  return (
    <button disabled={status !== 'ready'} onClick={() => playTestNote()}>
      Test note
    </button>
  )
}
