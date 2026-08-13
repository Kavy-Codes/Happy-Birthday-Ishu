import { ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

interface BackBarProps {
  onBack: () => void
  title?: string
  rightSlot?: React.ReactNode
  className?: string
}

export function BackBar({ onBack, title, rightSlot, className }: BackBarProps) {
  return (
    <div
      className={cn(
        'grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-2 py-3',
        'sticky top-[var(--safe-top)] z-30',
        className,
      )}
    >
      <button
        type="button"
        onClick={onBack}
        aria-label="Back to the world"
        className="soft-spring inline-flex h-11 w-11 items-center justify-center rounded-full border border-bark/15 bg-cream/70 text-bark backdrop-blur-sm hover:-translate-x-0.5 hover:border-lavender/50 hover:bg-cream hover:text-plum"
      >
        <ArrowLeft className="h-5 w-5" strokeWidth={1.6} />
      </button>
      <h2 className="truncate text-center font-serif text-lg font-medium leading-tight text-bark">
        {title}
      </h2>
      <div className="flex items-center justify-end gap-2">{rightSlot}</div>
    </div>
  )
}
