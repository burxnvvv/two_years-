import { useState } from 'react'
import { story } from '../content/story'
import { useAudio } from '../lib/audio'
import { useSky } from '../lib/sky'

export function AlternateRealityScene({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { label, rule, beats, next, ending, button, back } = story.alternate
  const [step, setStep] = useState(0)
  const { play } = useAudio()
  const beat = beats[step] // undefined once the beats are over
  useSky(
    beat
      ? { sep: beat.distance, y: 0.4, trail: 0.8, colour: 0, stars: 40 }
      : { sep: 0.012, y: 0.4, trail: 0.9, colour: 1, stars: 220, bloom: 0.6 },
  )

  const advance = () => {
    play(step + 1 === beats.length ? 'chime' : 'low')
    setStep(step + 1)
  }

  return (
    <section className="scene alternate" data-over={!beat}>
      {beat && <p className="imagined"><b>{label}</b>{rule}</p>}
      <div className="alt-body" aria-live="polite">
        <div className="alt-beat" key={step}>
          {beat ? (
            <>
              {(beat.left || beat.right) && <div className="lives"><p>{beat.left}</p><p>{beat.right}</p></div>}
              <p className="alt-text">{beat.text}</p>
            </>
          ) : (
            <h2 className="headline">{ending}</h2>
          )}
        </div>
      </div>
      <div className="stack">
        {beat ? (
          <button className="btn glass" onClick={advance}>{next}</button>
        ) : (
          <>
            <button className="btn" onClick={onNext}>{button}</button>
            <button className="btn ghost" onClick={onBack}>{back}</button>
          </>
        )}
      </div>
    </section>
  )
}
