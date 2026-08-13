interface BirthdayConfettiProps {
  reduced?: boolean
  count?: number
  className?: string
}

const COLORS = ['#ed9aa6', '#f3d892', '#e2c999', '#d3c8e0', '#e7b8b0', '#f8cdd3'] as const

const FALL = Array.from({ length: 24 }, (_, i) => ({
  left: (i * 43 + 9) % 98,
  delay: (i % 8) * 0.9,
  duration: 5.5 + ((i * 11) % 42) / 10,
  color: COLORS[i % COLORS.length],
  width: 6 + ((i * 5) % 6),
  height: 10 + ((i * 7) % 8),
  flip: i % 3 === 0,
}))

/**
 * Confetti rectangles tumbling down forever. Decorative, never blocks input.
 */
export function BirthdayConfetti({ reduced, count = 24, className }: BirthdayConfettiProps) {
  if (reduced) return null
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`}
      aria-hidden="true"
    >
      {FALL.slice(0, count).map((c, i) => (
        <span
          key={i}
          className="anim-confetti-fall absolute"
          style={{
            left: `${c.left}%`,
            top: '-2vh',
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.duration}s`,
          }}
        >
          <span
            className="block rounded-[1px]"
            style={{
              width: c.width,
              height: c.height,
              background: c.color,
              transform: c.flip ? 'rotate(24deg)' : 'rotate(-20deg)',
              boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
            }}
          />
        </span>
      ))}
    </div>
  )
}