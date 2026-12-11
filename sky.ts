import { useEffect } from 'react'

/**
 * The sky is one canvas behind every scene. Two lights live in it, one per
 * friend. Scenes don't draw anything: they say where the lights should be and
 * the canvas eases towards it, so the lights travel through the whole story.
 */
export interface SkyState {
  /** Distance of each light from the centre, as a fraction of the width. */
  sep: number
  /** Height of the lights, 0 top to 1 bottom. */
  y: number
  /** Opacity of the lights. */
  glow: number
  /** Opacity of the trails they leave upwards. */
  trail: number
  /** 1 is warm and cool, 0 is grey: the alternate reality. */
  colour: number
  /** Number of stars. */
  stars: number
  /** 0 side by side, 1 circling one another. */
  orbit: number
  /** Shared halo around both. */
  bloom: number
}

export const defaultSky: SkyState = { sep: 0.3, y: 0.25, glow: 0.9, trail: 0, colour: 1, stars: 170, orbit: 0, bloom: 0 }

let target: SkyState = defaultSky
const listeners = new Set<() => void>()
export const getSky = () => target
export const onSky = (fn: () => void) => {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}

export function useSky(partial: Partial<SkyState>) {
  const key = JSON.stringify(partial)
  useEffect(() => {
    target = { ...defaultSky, ...(JSON.parse(key) as Partial<SkyState>) }
    listeners.forEach((fn) => fn())
  }, [key])
}
