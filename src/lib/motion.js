import { useReducedMotion } from 'motion/react'

// Easings and springs used across the site.
export const EASE = [0.32, 0.72, 0, 1]
export const EASE_IN = [0.7, 0, 0.84, 0]
export const SPRING = {
  carousel: { type: `spring`, stiffness: 110, damping: 20, mass: 1.1 },
  soft: { type: `spring`, stiffness: 170, damping: 26 },
  snappy: { type: `spring`, stiffness: 380, damping: 30 },
}

// `?motion=full` keeps every animation on even with "reduce motion" set.
export const FORCE_MOTION =
  typeof window !== `undefined` && new URLSearchParams(window.location.search).get(`motion`) === `full`
if (FORCE_MOTION) document.documentElement.classList.add(`motion-full`)

export function useCalm() {
  const reduce = useReducedMotion()
  return !FORCE_MOTION && !!reduce
}
