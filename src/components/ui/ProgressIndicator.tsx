import { cn } from '@/lib/utils'

interface ProgressIndicatorProps {
  found: number
  total: number
  label?: string
  className?: string
  onTap?: () => void
}

export function ProgressIndicator({
  found,
  total,
  label,
  className,
  onTap,
}: ProgressIndicatorProps) {
  const percent = total > 0 ? Math.round((found / total) * 100) : 0

  return (
    <button
      type="button"
      onClick={onTap}
      aria-label={`${found} of ${total} ${label ?? 'items discovered'}`}
      className={cn(
        'group inline-flex min-h-[40px] shrink-0 items-center gap-2.5 rounded-full border border-bark/15 bg-cream/70 py-1.5 pl-3 pr-3 text-left backdrop-blur-sm',
        className,
      )}
    >
      <span className="whitespace-nowrap font-serif text-base leading-none text-plum">
        {found}
        <span className="text-plum/50"> / {total}</span>
      </span>
      <span className="relative h-1.5 w-14 overflow-hidden rounded-full bg-bark/10 max-[400px]:hidden">
        <span
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-blush-dust to-lavender-deep transition-[width] duration-500 ease-out"
          style={{ width: `${percent}%` }}
        />
      </span>
      {label && (
        <span className="hidden text-xs uppercase tracking-[0.14em] text-bark/60 sm:inline">
          {label}
        </span>
      )}
    </button>
  )
}
