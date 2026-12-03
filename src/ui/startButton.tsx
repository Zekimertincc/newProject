import { startAudio, isWebAudioSupported } from '../engine'
import { useAudioStatus } from './useAudioStatus'

export function StartButton() {
  const status = useAudioStatus()
  const supported = isWebAudioSupported()

  let label = 'Start'
  let disabled = false
  let message = ''

  // TODO: tabloya göre label, disabled ve message'ı ayarla
  // (supported false ise ne olacak? status 'starting' ise? 'ready'? 'error'?)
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
        message = 'Audio is ready to use.'
    } else if (status === 'error') {
        label = 'Error Starting Audio'
        disabled = true
        message = 'There was an error starting the audio.'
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