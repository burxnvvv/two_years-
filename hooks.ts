import { useCallback, useEffect, useState } from 'react'

const query = '(prefers-reduced-motion: reduce)'
export const prefersReducedMotion = () => window.matchMedia(query).matches

export function useReducedMotion() {
  const [reduced, setReduced] = useState(prefersReducedMotion)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setReduced(mq.matches)
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return reduced
}

/** Counts up through `text`; `finish` jumps to the end. */
export function useTypewriter(text: string, msPerChar = 42, startDelay = 500) {
  const reduced = useReducedMotion()
  const [state, setState] = useState({ text, count: 0 })
  const count = reduced ? text.length : state.text === text ? state.count : 0
  const done = count >= text.length

  useEffect(() => {
    if (done) return
    const id = window.setTimeout(() => setState({ text, count: count + 1 }), count === 0 ? startDelay : msPerChar)
    return () => clearTimeout(id)
  }, [text, count, done, msPerChar, startDelay])

  const finish = useCallback(() => setState({ text, count: text.length }), [text])
  return { count, done, finish }
}
