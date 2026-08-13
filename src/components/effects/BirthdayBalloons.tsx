interface BirthdayBalloonsProps {
  reduced?: boolean
  count?: number
  className?: string
}

const COLORS = ['#ed9aa6', '#e7b8b0', '#f3d892', '#e2c999', '#d3c8e0', '#f8cdd3'] as const

// Deterministic "random" layout so the balloons feel scattered, never jumpy.
const LAYOUT = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 61 + 7) % 96,
  size: 34 + ((i * 13) % 26),
  color: COLORS[i % COLORS.length],
  riseDelay: (i % 9) * 2.6,
  riseDuration: 14 + ((i * 7) % 10),
  swayDelay: (i % 5) * 0.8,
}))

/**
 * Helium balloons drifting up and out of the frame, with a gentle swaying
 * inner layer. Purely decorative and never blocks interaction.
 */
export function BirthdayBalloons({ reduced, count = 16, className }: BirthdayBalloonsProps) {
  if (reduced) return null
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className ?? ''}`}
      aria-hidden="true"
    >
      {LAYOUT.slice(0, count).map((b, i) => (
        <span
          key={i}
          className="anim-balloon-rise absolute"
          style={{
            left: `${b.left}%`,
            top: 0,
            animationDelay: `${b.riseDelay}s`,
            animationDuration: `${b.riseDuration}s`,
          }}
        >
          <span
            className="anim-balloon-sway block"
            style={{ animationDelay: `${b.swayDelay}s` }}
          >
            <span className="block">
              <span
                className="relative block rounded-[50%_50%_50%_50%/52%_52%_48%_48%]"
                style={{
                  width: b.size,
                  height: b.size * 1.16,
                  background: `radial-gradient(circle at 34% 26%, rgba(255,255,255,0.55), ${b.color} 58%, rgba(0,0,0,0.08))`,
                  boxShadow: 'inset -6px -10px 14px rgba(0,0,0,0.1)',
                }}
              >
                <span
                  className="absolute left-[24%] top-[12%] h-[34%] w-[18%] rounded-full"
                  style={{ background: 'rgba(255,255,255,0.5)' }}
                />
                {/* knot */}
                <span
                  className="absolute -bottom-[7%] left-1/2 h-[11%] w-[18%] -translate-x-1/2"
                  style={{
                    background: b.color,
                    clipPath: 'polygon(50% 0, 0 100%, 100% 100%)',
                  }}
                />
              </span>
              {/* string */}
              <span className="mx-auto block h-[34px] w-px" style={{ background: 'rgba(93,70,54,0.45)' }} />
            </span>
          </span>
        </span>
      ))}
    </div>
  )
}