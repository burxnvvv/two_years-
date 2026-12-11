import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { story } from '../content/story'

export type Sfx = 'tap' | 'message' | 'chime' | 'low'

interface AudioApi {
  soundOn: boolean
  toggleSound: () => void
  play: (name: Sfx) => void
  /** False when no music file is configured, or it could not be loaded. */
  hasMusic: boolean
  musicOn: boolean
  toggleMusic: () => void
}

const Ctx = createContext<AudioApi | null>(null)
export const useAudio = () => {
  const api = useContext(Ctx)
  if (!api) throw new Error('useAudio needs AudioProvider')
  return api
}

// [frequency, start (s), length (s), volume]. Synthesised, so there are no files to load.
const notes: Record<Sfx, [number, number, number, number][]> = {
  tap: [[520, 0, 0.09, 0.05]],
  message: [[660, 0, 0.08, 0.05], [880, 0.06, 0.12, 0.04]],
  chime: [[523, 0, 0.9, 0.05], [659, 0.12, 0.9, 0.045], [784, 0.24, 1.2, 0.04]],
  low: [[110, 0, 1.4, 0.09], [165, 0.1, 1.2, 0.04]],
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const [soundOn, setSoundOn] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const [musicFailed, setMusicFailed] = useState(false)
  const ctx = useRef<AudioContext | null>(null)
  const music = useRef<HTMLAudioElement | null>(null)

  const sound = useCallback((name: Sfx) => {
    const ac = ctx.current
    if (!ac) return
    for (const [freq, at, len, vol] of notes[name]) {
      const osc = ac.createOscillator()
      const gain = ac.createGain()
      const t = ac.currentTime + at
      osc.type = 'sine'
      osc.frequency.value = freq
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(vol, t + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + len)
      osc.connect(gain).connect(ac.destination)
      osc.start(t)
      osc.stop(t + len + 0.05)
    }
  }, [])

  const play = useCallback((name: Sfx) => void (soundOn && sound(name)), [soundOn, sound])

  const toggleSound = useCallback(() => {
    if (soundOn) return setSoundOn(false)
    // Created inside the tap: browsers refuse audio that starts any other way.
    try {
      ctx.current ??= new AudioContext()
      void ctx.current.resume()
      sound('chime')
      setSoundOn(true)
    } catch {
      /* No audio on this device. The story works without it. */
    }
  }, [soundOn, sound])

  const toggleMusic = useCallback(() => {
    if (!story.music) return
    if (!music.current) {
      const el = new Audio(import.meta.env.BASE_URL + story.music)
      el.loop = true
      el.volume = 0.45
      el.addEventListener('error', () => {
        setMusicFailed(true)
        setMusicOn(false)
      })
      el.addEventListener('pause', () => setMusicOn(false))
      el.addEventListener('playing', () => setMusicOn(true))
      music.current = el
    }
    if (music.current.paused) music.current.play().catch(() => setMusicOn(false))
    else music.current.pause()
  }, [])

  useEffect(() => () => music.current?.pause(), [])

  const api = useMemo(
    () => ({ soundOn, toggleSound, play, hasMusic: story.music !== '' && !musicFailed, musicOn, toggleMusic }),
    [soundOn, toggleSound, play, musicFailed, musicOn, toggleMusic],
  )
  return <Ctx.Provider value={api}>{children}</Ctx.Provider>
}
