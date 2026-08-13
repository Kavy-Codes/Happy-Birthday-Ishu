import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Check } from 'lucide-react'
import { animate } from 'animejs'
import { stars } from '@/data/stars'
import { personalContent } from '@/data/siteContent'
import { useSave } from '@/app/providers'
import { useAudio } from '@/hooks/useAudio'
import { useToast } from '@/components/ui/Toast'
import { useGSAPCleanup } from '@/hooks/useGSAPCleanup'
import { ProgressIndicator } from '@/components/ui/ProgressIndicator'
import { Modal } from '@/components/ui/Modal'
import { BackBar } from '@/components/ui/BackBar'

interface StarGardenProps {
  onBack: () => void
  reduced: boolean
}

interface Layout {
  x: number
  y: number
  size: number
}

// Deterministic layout so stars never move between renders.
const LAYOUT: Layout[] = [
  { x: 10, y: 15, size: 2 },
  { x: 84, y: 12, size: 2.8 },
  { x: 55, y: 9, size: 2.2 },
  { x: 30, y: 22, size: 2.4 },
  { x: 72, y: 24, size: 1.8 },
  { x: 15, y: 34, size: 2.6 },
  { x: 90, y: 33, size: 2.2 },
  { x: 44, y: 40, size: 1.8 },
  { x: 64, y: 44, size: 2.6 },
  { x: 24, y: 50, size: 2 },
  { x: 84, y: 52, size: 2.4 },
  { x: 52, y: 56, size: 2.2 },
  { x: 12, y: 62, size: 2.8 },
  { x: 72, y: 66, size: 1.8 },
  { x: 34, y: 70, size: 2.2 },
  { x: 90, y: 72, size: 2 },
  { x: 8, y: 78, size: 2.2 },
  { x: 48, y: 80, size: 2.6 },
  { x: 66, y: 84, size: 2 },
  { x: 26, y: 88, size: 1.8 },
  { x: 82, y: 88, size: 2.4 },
  { x: 38, y: 14, size: 2.2 },
  { x: 62, y: 30, size: 2 },
  { x: 8, y: 46, size: 1.8 },
]

export function StarGarden({ onBack, reduced }: StarGardenProps) {
  const { isStarDiscovered, discoverStar, discoveredStarCount } = useSave()
  const { play } = useAudio()
  const { toast } = useToast()
  const [selected, setSelected] = useState<string | null>(null)
  const allFoundToasted = useRef(false)

  const selectedStar = useMemo(
    () => stars.find((s) => s.id === selected) ?? null,
    [selected],
  )
  const allFound = discoveredStarCount === stars.length

  useEffect(() => {
    if (allFound && !allFoundToasted.current) {
      allFoundToasted.current = true
      toast('Achievement unlocked: You know your husband\u2019s world.')
      play('chime')
    }
  }, [allFound, toast, play])

  const rootRef = useGSAPCleanup(
    ({ gsap }) => {
      if (reduced) {
        gsap.set('[data-garden-stars]', { opacity: 1 })
        return
      }
      gsap.fromTo(
        '[data-garden-stars]',
        { opacity: 0, scale: 0.96 },
        { opacity: 1, scale: 1, duration: 1.6, ease: 'power2.out' },
      )
    },
    [reduced],
  )

  const handleStar = useCallback(
    (id: string) => {
      const newlyDiscovered = !isStarDiscovered(id)
      if (newlyDiscovered) {
        discoverStar(id)
        play('sparkle')
        if (!reduced) {
          const btn = document.querySelector<HTMLElement>(`[data-star-id="${id}"]`)
          if (btn) {
            animate(btn, {
              scale: [1.25, 1],
              duration: 420,
              ease: 'outQuad',
            })
          }
        }
      }
      setSelected(id)
    },
    [isStarDiscovered, discoverStar, play, reduced],
  )

  const handleClose = useCallback(() => setSelected(null), [])

  return (
    <div
      ref={rootRef}
      className="relative flex min-h-dvh w-full flex-col overflow-hidden bg-plum-deep"
    >
      {/* soft light */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute left-1/2 top-1/4 h-72 w-72 -translate-x-1/2 rounded-full blur-[110px]"
          style={{ background: 'rgba(141,123,166,0.2)' }}
        />
        <div
          className="absolute bottom-10 right-6 h-48 w-48 rounded-full blur-[100px]"
          style={{ background: 'rgba(217,155,145,0.12)' }}
        />
      </div>

      <BackBar
        onBack={onBack}
        title={personalContent.starGardenTitle}
        className="relative z-10 px-4"
        rightSlot={
          <ProgressIndicator
            found={discoveredStarCount}
            total={stars.length}
            onTap={undefined}
          />
        }
      />

      <div className="relative z-10 px-5 text-center">
        <p className="text-hand text-xl text-lavender-soft/80">
          {personalContent.starGardenIntro}
        </p>
      </div>

      <div className="relative z-10 flex-1" data-garden-stars>
        {stars.map((star, i) => {
          const layout = LAYOUT[i % LAYOUT.length]
          const found = isStarDiscovered(star.id)
          return (
            <button
              key={star.id}
              data-star-id={star.id}
              type="button"
              onClick={() => handleStar(star.id)}
              aria-label={`Star: ${star.title}${found ? ', discovered' : ''}`}
              aria-pressed={found}
              className="absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full"
              style={{ left: `${layout.x}%`, top: `${layout.y}%` }}
            >
              <span
                className="absolute rounded-full"
                style={{
                  width: layout.size * 5,
                  height: layout.size * 5,
                  background: found
                    ? 'radial-gradient(circle, rgba(226,201,153,0.95), rgba(226,201,153,0.25))'
                    : 'radial-gradient(circle, rgba(214,206,231,0.9), rgba(182,166,201,0.2))',
                  boxShadow: found
                    ? '0 0 14px 3px rgba(226,201,153,0.4)'
                    : '0 0 10px 2px rgba(182,166,201,0.3)',
                  animation: `twinkle ${2.8 + (i % 5) * 0.7}s ease-in-out ${(i % 7) * 0.5}s infinite`,
                }}
              />
              {found && (
                <span
                  className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-plum-deep"
                  aria-hidden="true"
                >
                  <Check className="h-3 w-3" strokeWidth={2.5} />
                </span>
              )}
            </button>
          )
        })}
      </div>

      {allFound && (
        <p className="relative z-10 px-5 pb-[max(1.25rem,var(--safe-bottom))] pt-3 text-center text-hand text-xl text-gold-soft">
          {personalContent.starGardenComplete}
        </p>
      )}

      <Modal
        open={selected !== null}
        onClose={handleClose}
        title={selectedStar?.title ?? ''}
      >
        {selectedStar && (
          <p className="text-serif text-[17px] leading-relaxed text-bark">
            {selectedStar.message}
          </p>
        )}
      </Modal>
    </div>
  )
}
