import confetti from 'canvas-confetti'

const CONFETTI_COLORS = ['#ed9aa6', '#f3d892', '#e7b8b0', '#e2c999', '#d3c8e0', '#f8cdd3'] as const

/** A single happy burst — for unlocking, entering, blowing out the candles. */
export function birthdayBurst(opts: { originY?: number } = {}) {
  confetti({
    particleCount: 130,
    spread: 85,
    startVelocity: 38,
    gravity: 0.9,
    ticks: 220,
    origin: { y: opts.originY ?? 0.62 },
    colors: [...CONFETTI_COLORS],
    scalar: 1.05,
  })
}

/** A bigger celebration — cannons from both sides plus a centre pop. */
export function bigBirthdayBurst() {
  const colors = [...CONFETTI_COLORS]
  confetti({
    particleCount: 190,
    spread: 120,
    startVelocity: 44,
    gravity: 0.9,
    origin: { y: 0.45 },
    colors,
  })
  window.setTimeout(() => {
    confetti({ particleCount: 90, angle: 60, spread: 70, origin: { x: 0, y: 0.7 }, colors })
  }, 260)
  window.setTimeout(() => {
    confetti({ particleCount: 90, angle: 120, spread: 70, origin: { x: 1, y: 0.7 }, colors })
  }, 480)
}

/** Continuous gentle rain used inside scenes (kept small + short-lived). */
export function gentleConfetti(): void {
  confetti({
    particleCount: 46,
    spread: 110,
    startVelocity: 26,
    gravity: 1,
    decay: 0.94,
    ticks: 180,
    origin: { y: 0.1 },
    colors: [...CONFETTI_COLORS],
    disableForReducedMotion: true,
  })
}