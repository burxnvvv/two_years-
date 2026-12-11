import { useEffect, useRef, useState, type ReactNode } from 'react'
import { prefersReducedMotion } from '../lib/hooks'

/** Fades the current scene out, then mounts the next one at the top of the page. */
export function SceneTransition({ id, render }: { id: string; render: (id: string) => ReactNode }) {
  const [shown, setShown] = useState(id)
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)
  const leaving = shown !== id

  useEffect(() => {
    if (!leaving) return
    const t = window.setTimeout(() => setShown(id), prefersReducedMotion() ? 120 : 800)
    return () => clearTimeout(t)
  }, [id, leaving])

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo(0, 0)
    main.current?.focus({ preventScroll: true })
  }, [shown])

  return (
    <main ref={main} key={shown} tabIndex={-1} className={leaving ? 'stage leaving' : 'stage'} inert={leaving}>
      {render(shown)}
    </main>
  )
}
