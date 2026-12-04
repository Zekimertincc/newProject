import * as Tone from 'tone'

// The single definition of the audio status
export type AudioStatus = 'idle' | 'starting' | 'ready' | 'error'

// ── The module's own state (not exported) ──
// 1) The current status, starts as 'idle'
let status: AudioStatus = 'idle'

// 2) The Promise of the start in progress: null when no start is running
let pending: Promise<AudioStatus> | null = null
// 3) The list of listeners (a Set makes adding/removing easy)
const listeners: Set<(s: AudioStatus) => void> = new Set()
// Changes the status and notifies every listener.
// Not exported: the status changes only from inside this file.
function setStatus(next: AudioStatus): void {
    status = next;
    console.log("Audio status changed to:", next);
    listeners.forEach((listener) => listener(status));
    
}

// E01: does the browser support Web Audio?
export function isWebAudioSupported(): boolean {
  if ('AudioContext' in window || 'webkitAudioContext' in window) {
   return true;
  } else {
   return false;
  }
  
}

// Returns the current status
export function getAudioStatus(): AudioStatus {
  return status
}

// The listener is called when the status changes.
// Calling the returned function unsubscribes.
export function onAudioStatusChange(listener: (s: AudioStatus) => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
async function doStart(): Promise<AudioStatus> {
    setStatus('starting');
    try {
        await Tone.start();
        if (Tone.getContext().state === 'running') {
            setStatus('ready');
            return 'ready';
        } else {
            setStatus('error');
            return 'error';
        }
    } catch (error) {
        console.error("Error starting audio:", error);
        setStatus('error');
        return 'error';
    }
}
// CU0.1: starts audio. Must be called only from inside a click handler.
export async function startAudio(): Promise<AudioStatus> {
  // a) Not supported   → status 'error' (E01), return
    if (!isWebAudioSupported()) {
        setStatus('error');
        return 'error';
    }
  // b) Already 'ready'  → do nothing, return
    if (status === 'ready') {  
        return 'ready';
    }
  // c) Already 'starting' → await the start in progress, return
    if (pending) {
        return pending;
    }
  // d) Start, and clear pending here (not inside doStart): if Tone.start()
  //    threw synchronously, doStart's cleanup would run before this assignment
  //    and leave pending stuck on a finished promise.
    pending = doStart();
    try {
        return await pending;
    } finally {
        pending = null;
    }
}