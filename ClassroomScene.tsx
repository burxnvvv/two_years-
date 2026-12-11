import { useState } from 'react'
import { Typed } from '../components/Typed'
import { story } from '../content/story'
import { useAudio } from '../lib/audio'
import { useTypewriter } from '../lib/hooks'
import { useSky } from '../lib/sky'

function Desk({ x, y, s, tone }: { x: number; y: number; s: number; tone?: 'warm' | 'cool' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} className={tone ? `desk lit ${tone}` : 'desk'}>
      {tone && <ellipse className="pool" cx="0" cy="2" rx="62" ry="30" />}
      <path className="chair" d="M-17 14v-9q0-5 5-5h24q5 0 5 5v9" transform="translate(0 22)" />
      <path className="legs" d="M-38 10v44M38 10v44M-28 6v26M28 6v26" />
      <path className="top" d="M-32 -8h64l10 18h-84z" />
      <path className="lip" d="M-42 10h84v4h-84z" />
      {tone && <path className="page" d="M-13 -4h11l1 9h-14zM2 -4h11l2 9h-14z" />}
    </g>
  )
}

export function ClassroomScene({ onNext }: { onNext: () => void }) {
  const { lesson, rule, lines, next, button } = story.classroom
  const [index, setIndex] = useState(0)
  const { count, done, finish } = useTypewriter(lines[index])
  const { play } = useAudio()
  useSky({ sep: 0.22, y: 0.8, glow: 0.18, stars: 60 })
  const last = index === lines.length - 1

  const advance = () => {
    if (!done) return finish()
    if (last) return
    play('tap')
    setIndex(index + 1)
  }

  return (
    // Tapping anywhere is a shortcut; the button below does the same for keyboards.
    <section className="scene classroom" onClick={advance}>
      <div className="window-light" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div>
      <div className="board">
        <p className="lesson">{lesson}<span>{rule}</span></p>
        <div className="chalk">
          {lines.slice(0, index).map((l, i) => <p key={i} className="chalk-old">{l}</p>)}
          <p key={index} aria-live="polite"><Typed text={lines[index]} count={count} /></p>
        </div>
        <div className="tray" aria-hidden="true"><i /><i /></div>
      </div>
      <svg className="desks" viewBox="0 0 400 190" aria-hidden="true">
        <Desk x={60} y={42} s={0.55} /><Desk x={153} y={42} s={0.55} /><Desk x={247} y={42} s={0.55} /><Desk x={340} y={42} s={0.55} />
        <Desk x={105} y={108} s={1.05} tone="warm" /><Desk x={295} y={108} s={1.05} tone="cool" />
      </svg>
      <button
        className="btn"
        onClick={(e) => {
          e.stopPropagation()
          if (last && done) onNext()
          else advance()
        }}
      >
        {last && done ? button : next}
      </button>
    </section>
  )
}
