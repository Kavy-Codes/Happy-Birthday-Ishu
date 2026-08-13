import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface EnvelopeProps {
  title: string
  label?: string
  onOpen?: () => void
  className?: string
}

/**
 * A handcrafted envelope with a flap that lifts when opened.
 * The flap animation is done with transform so it stays cheap.
 */
export function Envelope({ title, label, onOpen, className }: EnvelopeProps) {
  const [open, setOpen] = useState(false)
  const flapRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!flapRef.current) return
    if (open) {
      flapRef.current.style.transform = 'rotateX(180deg)'
      flapRef.current.style.zIndex = '0'
    } else {
      flapRef.current.style.transform = 'rotateX(0deg)'
      flapRef.current.style.zIndex = '5'
    }
  }, [open])

  return (
    <button
      type="button"
      aria-label={open ? `${title}, open` : `Open when: ${title}`}
      aria-pressed={open}
      onClick={() => {
        if (!open) {
          setOpen(true)
          onOpen?.()
        } else {
          setOpen(false)
        }
      }}
      className={cn(
        'soft-spring relative block w-full max-w-[320px] mx-auto',
        className,
      )}
      style={{ perspective: '900px' }}
    >
      <div className="relative aspect-[10/6.4] w-full select-none">
        {/* body */}
        <div
          className="absolute inset-0 rounded-[10px]"
          style={{
            background: 'linear-gradient(180deg, #e3d4c0 0%, #d8c6ac 100%)',
            boxShadow: '0 10px 24px rgba(61,48,39,0.18)',
          }}
        />
        {/* pocket shadow at bottom for depth */}
        <div
          className="absolute inset-0 rounded-[10px]"
          style={{
            background: 'linear-gradient(0deg, rgba(61,48,39,0.14), transparent 46%)',
          }}
        />
        {/* letter peeking out */}
        <div
          className="absolute left-[12%] right-[12%] top-[16%] h-[68%] rounded-[6px] paper-surface transition-transform duration-500 ease-out"
          style={{
            transform: open ? 'translateY(46%)' : 'translateY(4%)',
            boxShadow: '0 6px 14px rgba(61,48,39,0.14)',
          }}
        >
          <div className="flex h-full flex-col items-center justify-center gap-1.5 px-4">
            <span className="text-hand text-bark/70 text-lg leading-none">
              a letter for you
            </span>
            <span className="block h-1.5 w-14 rounded-full bg-blush-dust/40" />
          </div>
        </div>
        {/* side folds */}
        <div
          className="absolute inset-0 rounded-[10px]"
          style={{
            background:
              'linear-gradient(70deg, rgba(61,48,39,0.08) 0%, transparent 26%, transparent 74%, rgba(61,48,39,0.08) 100%)',
          }}
        />
        {/* flap */}
        <div
          ref={flapRef}
          className="absolute left-0 top-0 h-[54%] w-full origin-top rounded-t-[10px] transition-transform duration-500 ease-out"
          style={{
            background: 'linear-gradient(180deg, #e8dbc9 0%, #dcc9ae 100%)',
            clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
            backfaceVisibility: 'hidden',
            boxShadow: '0 2px 6px rgba(61,48,39,0.1)',
          }}
        />
      </div>
      <div className="mt-3 text-center">
        <p className="font-serif text-lg leading-tight text-bark">{title}</p>
        {label && (
          <p className="mt-0.5 text-xs uppercase tracking-[0.18em] text-bark/50">
            {label}
          </p>
        )}
      </div>
    </button>
  )
}
