import { useState } from 'react'
import { places } from '@/data/places'
import { personalContent } from '@/data/siteContent'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { useToast } from '@/components/ui/Toast'
import { Modal } from '@/components/ui/Modal'
import { BackBar } from '@/components/ui/BackBar'
import { cn } from '@/lib/utils'

interface PlacesSceneProps {
  onBack: () => void
}

const BUBBLE_SPOTS = [
  { x: 18, y: 18 },
  { x: 74, y: 14 },
  { x: 42, y: 30 },
  { x: 12, y: 44 },
  { x: 80, y: 42 },
  { x: 30, y: 58 },
  { x: 68, y: 60 },
  { x: 46, y: 74 },
  { x: 52, y: 12 },
]

export function PlacesScene({ onBack }: PlacesSceneProps) {
  const { play } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const [open, setOpen] = useState<string | null>(null)
  const [homeFound, setHomeFound] = useState(false)

  const openPlace = (id: string, home: boolean) => {
    if (!has('secret-places')) {
      discover('secret-places')
      toast('Maybe home was never a place. Maybe it was always a person.')
    }
    play(home ? 'chime' : 'paper')
    if (home) setHomeFound(true)
    setOpen(id)
  }

  const active = places.find((p) => p.id === open) ?? null

  return (
    <div className="scene-shell justify-start overflow-hidden bg-cream">
      <BackBar
        onBack={onBack}
        title={personalContent.placesTitle}
        className="w-full max-w-md"
      />

      <p className="mb-4 mt-2 max-w-xs text-center text-hand text-xl text-bark-soft">
        {personalContent.placesIntro}
      </p>

      <div className="relative h-[52dvh] w-full max-w-md">
        {places.map((place, i) => {
          const spot = BUBBLE_SPOTS[i % BUBBLE_SPOTS.length]
          return (
            <button
              key={place.id}
              type="button"
              onClick={() => openPlace(place.id, !!place.home)}
              aria-label={`Place: ${place.label}`}
              className={cn(
                'soft-spring absolute flex min-h-[44px] items-center justify-center rounded-full px-5 py-3 text-center',
                place.home
                  ? 'anim-breathe border border-gold/60 bg-gold-soft text-plum-deep shadow-soft'
                  : 'anim-float-slow border border-bark/15 bg-cream-paper text-bark shadow-paper',
              )}
              style={{
                left: `${spot.x}%`,
                top: `${spot.y}%`,
                transform: `translate(-50%, -50%)`,
                animationDelay: `${(i % 5) * 0.6}s`,
                maxWidth: '44%',
              }}
            >
              <span className="text-[13px] leading-tight">{place.label}</span>
            </button>
          )
        })}
      </div>

      {homeFound && (
        <p className="mx-auto max-w-sm px-4 text-center text-hand text-2xl leading-snug text-plum anim-fade-in">
          {places.find((p) => p.home)?.message}
        </p>
      )}

      <Modal open={active !== null} onClose={() => setOpen(null)} title={active?.label ?? ''}>
        {active && (
          <div className="py-2 text-center">
            <p className="text-serif text-[19px] leading-relaxed text-bark">{active.message}</p>
            {active.home && (
              <p className="mt-4 text-hand text-2xl text-plum">I found you there. I always do.</p>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}
