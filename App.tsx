import { useCallback, useState } from 'react'
import { AudioController } from './components/AudioController'
import { SceneTransition } from './components/SceneTransition'
import { SkyCanvas } from './components/SkyCanvas'
import { AudioProvider, useAudio } from './lib/audio'
import { AlternateRealityScene } from './scenes/AlternateRealityScene'
import { ClassroomScene } from './scenes/ClassroomScene'
import { FinalLetter } from './scenes/FinalLetter'
import { FriendshipTimeline } from './scenes/FriendshipTimeline'
import { IntroScene } from './scenes/IntroScene'
import { MessagingScene } from './scenes/MessagingScene'
import { MiniQuest } from './scenes/MiniQuest'
import { PathsScene } from './scenes/PathsScene'

type Scene = 'intro' | 'classroom' | 'messages' | 'paths' | 'alternate' | 'timeline' | 'quest' | 'letter'

const chapter: Record<Scene, number> = {
  intro: 0, classroom: 1, messages: 2, paths: 3, alternate: 3, timeline: 4, quest: 5, letter: 6,
}
const CHAPTERS = 6

export function App() {
  return (
    <AudioProvider>
      <Story />
    </AudioProvider>
  )
}

function Story() {
  const [scene, setScene] = useState<Scene>('intro')
  const [seenAlternate, setSeenAlternate] = useState(false)
  const { play } = useAudio()

  const go = useCallback(
    (next: Scene) => {
      play(next === 'alternate' || next === 'paths' ? 'low' : next === 'letter' ? 'chime' : 'tap')
      if (next === 'alternate') setSeenAlternate(true)
      if (next === 'intro') setSeenAlternate(false)
      setScene(next)
    },
    [play],
  )

  const render = (id: string) => {
    switch (id as Scene) {
      case 'intro':
        return <IntroScene onNext={() => go('classroom')} />
      case 'classroom':
        return <ClassroomScene onNext={() => go('messages')} />
      case 'messages':
        return <MessagingScene onNext={() => go('paths')} />
      case 'paths':
        return <PathsScene seenAlternate={seenAlternate} onAlternate={() => go('alternate')} onReal={() => go('timeline')} />
      case 'alternate':
        return <AlternateRealityScene onNext={() => go('timeline')} onBack={() => go('paths')} />
      case 'timeline':
        return <FriendshipTimeline onNext={() => go('quest')} onBack={() => go('paths')} />
      case 'quest':
        return <MiniQuest onNext={() => go('letter')} />
      case 'letter':
        return <FinalLetter onReplay={() => go('intro')} />
    }
  }

  const n = chapter[scene]
  return (
    <div className="app" data-scene={scene}>
      <div className="mood mood-night" aria-hidden="true" />
      <div className="mood mood-class" aria-hidden="true" />
      <div className="mood mood-alt" aria-hidden="true" />
      <div className="mood mood-warm" aria-hidden="true" />
      <SkyCanvas />
      <header className="chrome">
        <div className="chapters" role="img" aria-label={n ? `Chapter ${n} of ${CHAPTERS}` : 'Opening'} data-hidden={n === 0}>
          {Array.from({ length: CHAPTERS }, (_, i) => (
            <span key={i} data-on={i < n} />
          ))}
        </div>
        <AudioController />
      </header>
      <SceneTransition id={scene} render={render} />
    </div>
  )
}
