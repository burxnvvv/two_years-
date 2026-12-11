import { useState } from 'react'
import { story } from '../content/story'
import { useAudio } from '../lib/audio'
import { filledOr } from '../lib/content'
import { useSky } from '../lib/sky'

export function FriendshipTimeline({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const { rule, title, hint, milestones, button, back } = story.timeline
  const [open, setOpen] = useState<number | null>(null)
  const [seen, setSeen] = useState<ReadonlySet<number>>(new Set())
  const { play } = useAudio()
  useSky({ sep: 0.2, y: 0.1, glow: 0, stars: 140 })

  const toggle = (i: number) => {
    play('tap')
    setOpen(open === i ? null : i)
    setSeen(new Set(seen).add(i))
  }

  return (
    <section className="scene timeline">
      <header>
        <p className="rule">{rule}</p>
        <h2 className="headline">{title}</h2>
        <p className="hint">{hint}</p>
      </header>
      <ol className="milestones">
        {milestones.map((m, i) => (
          <li key={i} data-open={open === i} data-seen={seen.has(i)}>
            <h3>
              <button aria-expanded={open === i} aria-controls={`moment-${i}`} onClick={() => toggle(i)}>
                {m.date && <small>{m.date}</small>}
                {m.title}
              </button>
            </h3>
            <div className="moment" id={`moment-${i}`} inert={open !== i}>
              <div><p>{filledOr(m.message, m.fallback)}</p></div>
            </div>
          </li>
        ))}
      </ol>
      <div className="stack">
        <button className="btn" onClick={onNext}>{button}</button>
        <button className="btn ghost" onClick={onBack}>{back}</button>
      </div>
    </section>
  )
}
