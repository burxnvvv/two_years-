import { ArrowRight, RotateCcw } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { story, type ChatItem, type Speaker } from '../content/story'
import { useAudio } from '../lib/audio'
import { filledOr, isFilled } from '../lib/content'
import { useReducedMotion } from '../lib/hooks'
import { useSky } from '../lib/sky'

type Stage = 'opening' | 'middle' | 'ending'
type Shown = ChatItem | { type: 'picked'; text: string }
const { chat, names } = story

// Shapes for bubbles whose real text hasn't been added: line widths in em.
const wordless = [[7], [10, 5], [5.5], [11, 8.5, 4], [8, 10], [4]]

function Bubble({ item, shape }: { item: Extract<ChatItem, { type: 'message' }>; shape: number }) {
  const who = item.from === 'me' ? filledOr(names.me, 'One friend') : filledOr(names.friend, 'The other friend')
  return (
    <div className={`bubble ${item.from}`}>
      <span className="sr-only">{who}: </span>
      {isFilled(item.text) ? item.text : (
        <>
          <span className="sr-only">a private message</span>
          <span className="wordless" aria-hidden="true">
            {wordless[shape % wordless.length].map((w, i) => <i key={i} style={{ width: `${w}em` }} />)}
          </span>
        </>
      )}
    </div>
  )
}

export function MessagingScene({ onNext }: { onNext: () => void }) {
  const [shown, setShown] = useState<Shown[]>([])
  const [queue, setQueue] = useState<ChatItem[]>(chat.opening)
  const [stage, setStage] = useState<Stage>('opening')
  const [typing, setTyping] = useState<Speaker | null>(null)
  const [effect, setEffect] = useState('')
  const thread = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { play } = useAudio()
  useSky({ sep: 0.46, y: 0.07, glow: 0.35, stars: 90 })

  const reveal = useCallback(() => {
    const next = queue[0]
    setTyping(null)
    setQueue(queue.slice(1))
    if (!next || next.type === 'hesitate') return
    setShown((s) => [...s, next])
    if (next.type === 'message') play('message')
  }, [queue, play])

  // Plays the head of the queue, then shortens it, which brings up the next.
  useEffect(() => {
    const next = queue[0]
    if (!next) return
    const k = reduced ? 0.3 : 1
    if (next.type === 'note') {
      const t = window.setTimeout(reveal, 950 * k)
      return () => clearTimeout(t)
    }
    const length = next.type === 'hesitate' ? 1100 : 900 + Math.min(1200, isFilled(next.text) ? next.text.length * 18 : 400)
    const t1 = window.setTimeout(() => setTyping(next.from), 500 * k)
    const t2 = window.setTimeout(reveal, (500 + length) * k)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [queue, reveal, reduced])

  useEffect(() => {
    const el = thread.current
    el?.scrollTo({ top: el.scrollHeight, behavior: reduced ? 'auto' : 'smooth' })
  }, [shown, typing, queue.length, reduced])

  const skip = () => {
    setTyping(null)
    setShown([...shown, ...queue.filter((i) => i.type !== 'hesitate')])
    setQueue([])
  }

  const replay = () => {
    play('tap')
    setShown([])
    setTyping(null)
    setEffect('')
    setStage('opening')
    setQueue([...chat.opening])
  }

  const more = () => {
    play('tap')
    setStage('middle')
    setQueue(chat.middle)
  }

  const choose = (i: number) => {
    const option = chat.choice[i]
    play(option.effect === 'burst' ? 'chime' : 'low')
    setEffect(option.effect)
    setShown([...shown, { type: 'picked', text: option.label }])
    setStage('ending')
    setQueue([...option.reaction, ...chat.ending])
  }

  const title = isFilled(names.me) && isFilled(names.friend) ? `${names.me} & ${names.friend}` : chat.title
  const busy = queue.length > 0

  return (
    <section className="scene messages">
      <div className="phone">
        <div className="phone-head">
          <span className="pair" aria-hidden="true"><i /><i /></span>
          <div>
            <h2>{title}</h2>
            <p>{typing ? 'typing...' : chat.status}</p>
          </div>
          <button className="icon-btn" onClick={replay} aria-label="Replay the conversation"><RotateCcw size={18} aria-hidden /></button>
        </div>

        <div className={`thread ${effect}`} ref={thread} role="log" aria-label="Conversation" tabIndex={0}>
          <div className="thread-inner">
            {shown.map((item, i) =>
              item.type === 'message' ? <Bubble key={i} item={item} shape={i} />
              : item.type === 'hesitate' ? null
              : <p key={i} className={item.type === 'picked' ? 'note picked' : 'note'}>{item.text}</p>,
            )}
            {typing && <div className={`bubble typing ${typing}`} aria-hidden="true"><i /><i /><i /></div>}
          </div>
        </div>

        <div className="composer">
          {busy ? (
            <button className="btn ghost" onClick={skip}>Skip ahead</button>
          ) : stage === 'opening' ? (
            <button className="btn" onClick={more}>{chat.openingButton}</button>
          ) : stage === 'middle' ? (
            <div className="choices" role="group" aria-label="Choose your reply">
              {chat.choice.map((c, i) => <button key={c.label} className="btn glass" onClick={() => choose(i)}>{c.label}</button>)}
            </div>
          ) : (
            <button className="btn" onClick={onNext}>{chat.endingButton}<ArrowRight size={18} aria-hidden /></button>
          )}
        </div>
      </div>
    </section>
  )
}
