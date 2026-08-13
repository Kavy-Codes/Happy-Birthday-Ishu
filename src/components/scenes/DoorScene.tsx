import { useCallback, useEffect, useState } from 'react'
import { animate } from 'animejs'
import { doorLines, doorEnd } from '@/data/door'
import { personalContent } from '@/data/siteContent'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { useToast } from '@/components/ui/Toast'
import { BackBar } from '@/components/ui/BackBar'
import { cn } from '@/lib/utils'

interface DoorSceneProps {
  onBack: () => void
  reduced: boolean
}

export function DoorScene({ onBack, reduced }: DoorSceneProps) {
  const { play } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const [open, setOpen] = useState(false)

  const handleOpen = useCallback(() => {
    if (open) return
    setOpen(true)
    play('paper')
    if (!has('secret-door')) {
      discover('secret-door')
      toast('If I were there right now, I would stay.')
    }
    if (!reduced) {
      const door = document.querySelector('[data-door-panel]')
      if (door) {
        animate(door, {
          rotateY: [0, -100],
          duration: 1400,
          ease: 'inOutQuad',
        })
      }
    }
  }, [open, play, has, discover, toast, reduced])

  // reduced motion: show the open room instantly
  useEffect(() => {
    if (reduced && !open) setOpen(true)
  }, [reduced, open])

  return (
    <div className="scene-shell justify-start bg-plum-deep">
      <BackBar
        onBack={onBack}
        title={personalContent.doorTitle}
        className="w-full max-w-md"
        rightSlot={<span className="px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-cream/50">just for you</span>}
      />

      {!open ? (
        <div className="flex flex-1 flex-col items-center justify-center pb-[max(1.5rem,var(--safe-bottom))]">
          <p className="mb-10 max-w-xs text-center text-hand text-2xl leading-snug text-cream/90">
            {personalContent.doorPrompt}
          </p>

          <button
            type="button"
            onClick={handleOpen}
            aria-label="Open the door"
            className="soft-spring relative h-72 w-48"
            style={{ perspective: '1000px' }}
          >
            {/* frame */}
            <span
              className="absolute inset-0 rounded-2xl"
              style={{ background: 'linear-gradient(180deg, #3a2c49, #2c2137)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
              aria-hidden="true"
            />
            <span
              data-door-panel
              className="absolute inset-y-0 left-0 w-full rounded-2xl"
              style={{
                background: 'linear-gradient(180deg, #8d7ba6 0%, #6f5d88 60%, #5b4a70 100%)',
                transformOrigin: 'left center',
                backfaceVisibility: 'hidden',
              }}
              aria-hidden="true"
            />
            {/* panel lines */}
            <span
              className="absolute left-1/2 top-1/2 h-[70%] w-px -translate-x-1/2 -translate-y-1/2 bg-plum-deep/30"
              aria-hidden="true"
            />
            {/* handle */}
            <span
              className="absolute right-5 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full border-4 border-gold"
              style={{ boxShadow: '0 0 12px rgba(226,201,153,0.5)' }}
              aria-hidden="true"
            />
          </button>

          <p className="mt-8 text-xs uppercase tracking-[0.24em] text-cream/40">tap the door</p>
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-[max(1.5rem,var(--safe-bottom))]">
          <div className="w-full max-w-md space-y-4 text-center">
            {doorLines.map((line, i) => (
              <p
                key={i}
                className={cn('text-serif text-xl leading-relaxed text-cream/90 anim-fade-in')}
                style={{ animationDelay: `${i * 0.7}s` }}
              >
                {line}
              </p>
            ))}
            <p
              className="pt-4 text-hand text-3xl text-gold-soft anim-fade-in"
              style={{ animationDelay: `${doorLines.length * 0.7 + 0.3}s` }}
            >
              {doorEnd}
            </p>
            <p
              className="pt-2 text-xs uppercase tracking-[0.22em] text-cream/40 anim-fade-in"
              style={{ animationDelay: `${doorLines.length * 0.7 + 1}s` }}
            >
              from your husband, across the distance
            </p>
          </div>
        </div>
      )}
    </div>
  )
}
