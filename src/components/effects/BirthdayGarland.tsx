interface BirthdayGarlandProps {
  className?: string
}

const FLAGS = ['#ed9aa6', '#e7b8b0', '#f3d892', '#d3c8e0', '#f3d892', '#e7b8b0', '#ed9aa6'] as const

/**
 * A string of scalloped bunting, the kind that hangs across the room on a
 * birthday morning. Used under headings to make it feel like a party.
 */
export function BirthdayGarland({ className }: BirthdayGarlandProps) {
  return (
    <div className={`anim-bunting-sway mx-auto w-full max-w-sm ${className ?? ''}`} aria-hidden="true">
      <div className="flex items-start justify-center gap-[3px]">
        <span className="h-[10px] w-px bg-bark/25" />
        {FLAGS.map((color, i) => (
          <span key={i} className="flex flex-col items-center">
            <span className="block h-[7px] w-[10px] rounded-t-full" style={{ background: color }} />
            <span
              className="block"
              style={{
                width: 30 + (i % 2) * 6,
                height: 30 + ((i * 3) % 8),
                background: color,
                opacity: 0.9,
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
              }}
            />
          </span>
        ))}
        <span className="h-[10px] w-px bg-bark/25" />
      </div>
    </div>
  )
}