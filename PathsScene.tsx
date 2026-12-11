import { Check } from 'lucide-react'
import { story } from '../content/story'
import { useSky } from '../lib/sky'

interface Props {
  seenAlternate: boolean
  onAlternate: () => void
  onReal: () => void
}

export function PathsScene({ seenAlternate, onAlternate, onReal }: Props) {
  const { question, alternate, real, visited } = story.paths
  useSky({ sep: 0.25, y: 0.36, stars: 120, glow: 0 })
  return (
    <section className="scene paths">
      <h2 className="headline">{question}</h2>
      <div className="doors">
        <button className="door door-alt" onClick={onAlternate}>
          <svg viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
            <path d="M34 0V300" /><path d="M66 0V300" />
          </svg>
          <span>
            {alternate}
            {seenAlternate && <small><Check size={14} aria-hidden /> {visited}</small>}
          </span>
        </button>
        <button className="door door-real" onClick={onReal}>
          <svg viewBox="0 0 100 300" preserveAspectRatio="none" aria-hidden="true">
            <path className="w" d="M34 0C34 60 66 40 66 100S34 140 34 200S66 240 66 300" />
            <path className="c" d="M66 0C66 60 34 40 34 100S66 140 66 200S34 240 34 300" />
          </svg>
          <span>{real}</span>
        </button>
      </div>
    </section>
  )
}
