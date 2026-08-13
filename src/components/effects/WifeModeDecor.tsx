interface WifeModeDecorProps {
  reduced: boolean
}

const PETALS = [
  { left: '6%', delay: 0, duration: 16, size: 14 },
  { left: '22%', delay: 3, duration: 19, size: 11 },
  { left: '40%', delay: 1.5, duration: 17, size: 13 },
  { left: '58%', delay: 5, duration: 20, size: 10 },
  { left: '74%', delay: 2.5, duration: 18, size: 12 },
  { left: '90%', delay: 4, duration: 21, size: 9 },
]

/**
 * Softly drifting flower petals shown only while Wife Mode is active.
 */
export function WifeModeDecor({ reduced }: WifeModeDecorProps) {
  if (reduced) return null
  return (
    <div className="pointer-events-none fixed inset-0 z-[70]" aria-hidden="true">
      {PETALS.map((p, i) => (
        <span
          key={i}
          className="absolute top-[-20px] block"
          style={{
            left: p.left,
            animation: `petal-fall ${p.duration}s linear ${p.delay}s infinite`,
          }}
        >
          <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="#e7b8b0">
            <ellipse cx="12" cy="6" rx="5" ry="4" />
            <ellipse cx="18" cy="12" rx="5" ry="4" />
            <ellipse cx="12" cy="18" rx="5" ry="4" />
            <ellipse cx="6" cy="12" rx="5" ry="4" />
            <circle cx="12" cy="12" r="3" fill="#c9a96a" />
          </svg>
        </span>
      ))}
    </div>
  )
}
