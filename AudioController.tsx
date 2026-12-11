import { Music, Volume2, VolumeX } from 'lucide-react'
import { useAudio } from '../lib/audio'

export function AudioController() {
  const { soundOn, toggleSound, hasMusic, musicOn, toggleMusic } = useAudio()
  return (
    <div className="audio">
      {hasMusic && (
        <button className="icon-btn" data-on={musicOn} aria-label={musicOn ? 'Turn music off' : 'Turn music on'} onClick={toggleMusic}>
          <Music size={19} aria-hidden />
        </button>
      )}
      <button className="icon-btn" data-on={soundOn} aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'} onClick={toggleSound}>
        {soundOn ? <Volume2 size={19} aria-hidden /> : <VolumeX size={19} aria-hidden />}
      </button>
    </div>
  )
}
