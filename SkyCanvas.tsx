import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../lib/hooks'
import { getSky, onSky, type SkyState } from '../lib/sky'

const WARM = '242,185,143'
const COOL = '169,184,255'
const GREY = '150,160,172'
const MAX_STARS = 730
const STEP = 5 // px between trail points

// Seeded, so the sky is the same sky every time it opens.
function makeStars() {
  let seed = 20240607
  const rnd = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
  return Array.from({ length: MAX_STARS }, () => ({
    x: rnd(), y: rnd(), r: 0.8 + rnd() ** 3 * 1.5, a: 0.25 + rnd() * 0.65, phase: rnd() * 6.28, drift: 0.2 + rnd() * 0.8,
  }))
}

function makeGlow(rgb: string) {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')!
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  grad.addColorStop(0, 'rgba(255,252,248,1)')
  grad.addColorStop(0.025, 'rgba(255,252,248,.95)')
  // A steep falloff, like a real point of light, rather than a flat disc.
  for (let d = 0.05; d <= 1; d += 0.05) grad.addColorStop(d, `rgba(${rgb},${0.6 * Math.exp(-d * 9) + 0.07 * (1 - d) ** 2})`)
  g.fillStyle = grad
  g.fillRect(0, 0, 128, 128)
  return c
}

export function SkyCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = ref.current!
    const g = canvas.getContext('2d')
    if (!g) return
    const stars = makeStars()
    const glows = { warm: makeGlow(WARM), cool: makeGlow(COOL), grey: makeGlow(GREY) }
    const now: SkyState = { ...getSky() }
    const mid: SkyState = { ...now } // eased twice, so the trails curve instead of kinking
    let w = 0, h = 0, raf = 0, last = 0, carry = 0
    let trail: [number, number][] = []

    const resize = () => {
      const r = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      if (r.width === w && r.height === h) return
      w = r.width
      h = r.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      trail = []
      if (reduced) draw(0)
    }

    const stroke = (side: 0 | 1, rgb: string, alpha: number, y: number) => {
      const grad = g.createLinearGradient(0, y, 0, Math.min(y - 1, y - trail.length * STEP))
      grad.addColorStop(0, `rgba(${rgb},${alpha})`)
      grad.addColorStop(1, `rgba(${rgb},0)`)
      g.strokeStyle = grad
      g.beginPath()
      trail.forEach((p, i) => g.lineTo(p[side], y - i * STEP - (i ? carry : 0)))
      g.stroke()
    }

    function draw(t: number) {
      if (!g) return
      g.clearRect(0, 0, w, h)
      g.globalCompositeOperation = 'source-over'

      g.fillStyle = '#e9e7ff'
      const shown = Math.min(MAX_STARS, now.stars)
      for (let i = 0; i < shown; i++) {
        const s = stars[i]
        const y = (((s.y * h - t * s.drift * 2.2) % h) + h) % h
        g.globalAlpha = s.a * (0.65 + 0.35 * Math.sin(t * 0.9 + s.phase)) * Math.min(1, shown - i)
        if (s.r < 1.3) g.fillRect(s.x * w, y, s.r, s.r)
        else {
          g.beginPath()
          g.arc(s.x * w, y, s.r / 2, 0, 6.3)
          g.fill()
        }
      }

      const span = Math.min(w, 820)
      const cx = w / 2
      const y = now.y * h
      const r = now.sep * span
      const turn = t * 0.5
      const sway = Math.sin(t * 0.7) * span * 0.008
      const o = now.orbit
      const ax = cx - r * (1 - o + o * Math.cos(turn)) + sway
      const bx = cx + r * (1 - o + o * Math.cos(turn)) - sway
      const ay = y - o * r * 0.45 * Math.sin(turn) + Math.sin(t * 0.9) * 4
      const by = y + o * r * 0.45 * Math.sin(turn) + Math.cos(t * 0.8) * 4

      const max = Math.ceil((h * 0.8) / STEP)
      if (reduced) trail = Array.from({ length: max }, () => [ax, bx])
      else {
        while (carry >= STEP) {
          carry -= STEP
          trail.unshift([ax, bx])
        }
        if (!trail.length) trail.push([ax, bx])
        trail[0] = [ax, bx]
        if (trail.length > max) trail.length = max
      }

      g.globalCompositeOperation = 'lighter'
      g.lineWidth = 1.5
      g.globalAlpha = 1
      const c = now.colour
      if (now.trail > 0.01) {
        if (c > 0.01) {
          stroke(0, WARM, now.trail * c, ay)
          stroke(1, COOL, now.trail * c, by)
        }
        if (c < 0.99) {
          stroke(0, GREY, now.trail * (1 - c), ay)
          stroke(1, GREY, now.trail * (1 - c), by)
        }
      }

      const size = 190
      const put = (img: HTMLCanvasElement, x: number, yy: number, a: number, s = size) => {
        if (a < 0.01) return
        g.globalAlpha = Math.min(1, a)
        g.drawImage(img, x - s / 2, yy - s / 2, s, s)
      }
      put(glows.warm, cx, y, now.bloom * 0.35, span * 1.1)
      put(glows.cool, cx, y, now.bloom * 0.35, span * 1.5)
      put(glows.warm, ax, ay, now.glow * c)
      put(glows.cool, bx, by, now.glow * c)
      put(glows.grey, ax, ay, now.glow * (1 - c) * 0.8)
      put(glows.grey, bx, by, now.glow * (1 - c) * 0.8)
      g.globalAlpha = 1
    }

    const frame = (ms: number) => {
      const dt = Math.min(0.05, Math.max(0, (ms - last) / 1000))
      last = ms
      carry += dt * 46
      const target = getSky()
      const ease = 1 - Math.exp(-dt * 2.4)
      for (const k of Object.keys(now) as (keyof SkyState)[]) {
        mid[k] += (target[k] - mid[k]) * ease
        now[k] += (mid[k] - now[k]) * ease
      }
      draw(ms / 1000)
      raf = requestAnimationFrame(frame)
    }

    const still = () => {
      Object.assign(now, getSky())
      draw(0)
    }
    const visibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduced) raf = requestAnimationFrame(frame)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    let off = () => {}
    if (reduced) {
      still()
      off = onSky(still)
    } else raf = requestAnimationFrame(frame)
    document.addEventListener('visibilitychange', visibility)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      off()
      document.removeEventListener('visibilitychange', visibility)
    }
  }, [reduced])

  return <canvas ref={ref} className="sky" aria-hidden="true" />
}
