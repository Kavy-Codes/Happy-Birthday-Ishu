export const ANIM_DURATION = {
  instant: 0.2,
  fast: 0.4,
  base: 0.7,
  slow: 1.2,
  cinematic: 1.8,
}

export const ANIM_EASE = {
  out: 'power2.out',
  inOut: 'power2.inOut',
  soft: 'power3.out',
  elastic: 'elastic.out(1, 0.6)',
} as const

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}
