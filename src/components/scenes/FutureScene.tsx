import { useState } from 'react'
import { Sofa, Monitor, Tv, Utensils, Footprints, Moon } from 'lucide-react'
import type { FutureCard } from '@/data/future'
import { futureCards } from '@/data/future'
import { personalContent } from '@/data/siteContent'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { useToast } from '@/components/ui/Toast'
import { Modal } from '@/components/ui/Modal'
import { BackBar } from '@/components/ui/BackBar'

interface FutureSceneProps {
  onBack: () => void
}

const ICONS: Record<FutureCard['icon'], typeof Sofa> = {
  sofa: Sofa,
  work: Monitor,
  tv: Tv,
  food: Utensils,
  walk: Footprints,
  goodnight: Moon,
}

export function FutureScene({ onBack }: FutureSceneProps) {
  const { play } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const [open, setOpen] = useState<FutureCard | null>(null)

  const openCard = (card: FutureCard) => {
    if (!has('secret-future')) {
      discover('secret-future')
      toast('You looked into the version of the future I keep folded in my pocket.')
    }
    play('paper')
    setOpen(card)
  }

  return (
    <div className="scene-shell justify-start bg-cream">
      <BackBar
        onBack={onBack}
        title={personalContent.futureTitle}
        className="w-full max-w-md"
      />

      <p className="mb-6 mt-2 max-w-xs text-center text-hand text-xl text-bark-soft">
        {personalContent.futureIntro}
      </p>

      <div
        className="flex w-full max-w-md snap-x snap-mandatory gap-4 overflow-x-auto pb-8 pt-4"
        style={{ scrollPaddingInline: '1.25rem', scrollbarWidth: 'none' }}
      >
        <div className="w-[min(max(11vw,calc(50vw-160px)),64px)] shrink-0" aria-hidden="true" />
        {futureCards.map((card, i) => {
          const Icon = ICONS[card.icon]
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => openCard(card)}
              aria-label={`Open future: ${card.title}`}
              className="soft-spring press-card relative w-[78vw] max-w-[320px] shrink-0 snap-center rounded-2xl border border-bark/10 bg-cream-paper p-5 text-left shadow-paper"
              style={{ transform: i % 2 === 0 ? 'rotate(-1.2deg)' : 'rotate(1.2deg)' }}
            >
              {/* tape */}
              <span
                className="absolute -top-3 left-1/2 h-6 w-24 -translate-x-1/2 -rotate-2 rounded-sm"
                style={{ background: 'rgba(226,201,153,0.5)' }}
                aria-hidden="true"
              />
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-lavender-soft text-plum-deep">
                  <Icon className="h-5 w-5" strokeWidth={1.6} />
                </span>
                <span className="text-xs uppercase tracking-[0.18em] text-lavender-deep">
                  future {String(i + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="mt-4 text-serif text-xl font-medium leading-snug text-plum">{card.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-bark-soft">{card.note}</p>
              <p className="mt-3 text-xs text-bark-soft/70">tap to open</p>
            </button>
          )
        })}
        <div className="w-[min(max(11vw,calc(50vw-160px)),64px)] shrink-0" aria-hidden="true" />
      </div>

      <p className="mx-auto max-w-xs text-center text-hand text-2xl leading-snug text-plum">
        {personalContent.futureEnd}
      </p>

      <Modal open={open !== null} onClose={() => setOpen(null)} title={open?.title ?? ''}>
        {open && (
          <div className="py-2">
            <p className="text-serif text-[19px] leading-relaxed text-bark">{open.note}</p>
            <p className="mt-4 text-hand text-xl text-lavender-deep">I can't wait for this one to be real.</p>
          </div>
        )}
      </Modal>
    </div>
  )
}
