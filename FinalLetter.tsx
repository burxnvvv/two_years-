import { Music, RotateCcw } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { story } from '../content/story'
import { useAudio } from '../lib/audio'
import { isFilled } from '../lib/content'
import { useReducedMotion } from '../lib/hooks'
import { useSky } from '../lib/sky'

const { letter, finale } = story
const WORD = 0.13 // seconds between words
const greeting = isFilled(letter.greeting) ? [letter.greeting] : []
const signature = isFilled(letter.signature) ? [letter.signature] : []
const blocks = [...greeting, ...letter.paragraphs, ...signature]

function Letter({ onDone }: { onDone: () => void }) {
  const reduced = useReducedMotion()
  const [count, setCount] = useState(1)
  const [all, setAll] = useState(false)
  const lines = useRef<(HTMLParagraphElement | null)[]>([])
  const complete = all || reduced || count > blocks.length
  useSky({ sep: 0.07, y: 0.15, glow: 0.8, stars: 110, bloom: 0.12 })

  useEffect(() => {
    if (complete) return
    const words = blocks[count - 1].split(' ').length
    const t = window.setTimeout(() => setCount(count + 1), words * WORD * 1000 + 1500)
    return () => clearTimeout(t)
  }, [count, complete])

  useEffect(() => {
    if (!complete && count > 1) lines.current[count - 1]?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [count, complete])

  return (
    <section className="scene letter">
      <h2 className="sr-only">A letter</h2>
      <div className="letter-body" data-all={complete}>
        {blocks.map((text, i) => (
          <p
            key={i}
            ref={(el) => void (lines.current[i] = el)}
            className={i >= blocks.length - signature.length ? 'signature' : undefined}
            data-on={complete || i < count}
          >
            {text.split(' ').map((word, j) => (
              <span key={j} style={{ animationDelay: `${j * WORD}s` }}>{word} </span>
            ))}
          </p>
        ))}
      </div>
      <div className="letter-action">
        {complete ? (
          <button className="btn rise" onClick={onDone}>{letter.button}</button>
        ) : (
          <button className="btn glass" onClick={() => setAll(true)}>{letter.showAll}</button>
        )}
      </div>
    </section>
  )
}

function Finale({ onReplay }: { onReplay: () => void }) {
  const { hasMusic, musicOn, toggleMusic } = useAudio()
  const ref = useRef<HTMLElement>(null)
  // The two lights finally share one orbit, and the sky fills with a star per day.
  useSky({ sep: 0.05, y: 0.27, orbit: 1, stars: finale.days, bloom: 0.9, glow: 1 })
  useEffect(() => {
    window.scrollTo(0, 0)
    ref.current?.focus({ preventScroll: true })
  }, [])
  return (
    <section className="scene finale" ref={ref} tabIndex={-1}>
      <h2 className="title">
        {finale.lines.map((l, i) => <span key={l} className="title-word" style={{ animationDelay: `${1.6 + i * 1.3}s` }}>{l} </span>)}
      </h2>
      <div className="finale-foot">
        <p className="lede">{finale.daysNote}</p>
        <p className="rule">{finale.rule}</p>
        <div className="stack">
          <button className="btn glass" onClick={onReplay}><RotateCcw size={17} aria-hidden />{finale.replay}</button>
          {hasMusic && (
            <button className="btn ghost" onClick={toggleMusic}>
              <Music size={17} aria-hidden />{musicOn ? 'Pause the music' : 'Play some music'}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

export function FinalLetter({ onReplay }: { onReplay: () => void }) {
  const [part, setPart] = useState<'letter' | 'closing' | 'finale'>('letter')
  const { play } = useAudio()

  useEffect(() => {
    if (part !== 'closing') return
    const t = window.setTimeout(() => {
      setPart('finale')
      play('chime')
    }, 900)
    return () => clearTimeout(t)
  }, [part, play])

  if (part === 'finale') return <Finale onReplay={onReplay} />
  return (
    <div className={part === 'closing' ? 'closing' : undefined} inert={part === 'closing'}>
      <Letter onDone={() => setPart('closing')} />
    </div>
  )
}
