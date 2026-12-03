import { useSyncExternalStore } from 'react'
import { getAudioStatus, onAudioStatusChange } from '../engine'
import type { AudioStatus } from '../engine'

// Engine'deki ses durumunu React'a bağlar. Durum değişince component yeniden çizilir.
export function useAudioStatus(): AudioStatus {
  return useSyncExternalStore(onAudioStatusChange, getAudioStatus)
}