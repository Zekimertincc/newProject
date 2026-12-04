import { startAudio, isWebAudioSupported } from '../engine'
import { useAudioStatus } from './useAudioStatus'

export function StartButton() {
  const status = useAudioStatus()
  const supported = isWebAudioSupported()

  let label = 'Start'
  let disabled = false
  let message = ''

  // Label, disabled state and message are derived from the status (CU0.1 dossier).
    if (!supported) {
        label = 'Web Audio not supported'
        disabled = true
        message = 'Your browser does not support Web Audio API.'
    } else if (status === 'starting') {
        label = 'Starting...'
        disabled = true
        message = 'Audio is starting, please wait.'
    } else if (status === 'ready') {
        label = 'Audio Ready'
        disabled = true
    } else if (status === 'error') {
        // E02: stay enabled so the user can retry.
        label = 'Retry'
        message = 'Could not start audio. Please try again.'
    }
  return (
    <div>
      <button disabled={disabled} onClick={() => void startAudio()}>
        {label}
      </button>
      {message && <p>{message}</p>}
    </div>
  )
}
