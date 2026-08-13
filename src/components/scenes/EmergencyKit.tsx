import { useState } from 'react'
import { kitItems } from '@/data/emergency'
import type { KitItemType } from '@/data/emergency'
import { personalContent } from '@/data/siteContent'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { useToast } from '@/components/ui/Toast'
import { Modal } from '@/components/ui/Modal'
import { BackBar } from '@/components/ui/BackBar'

interface EmergencyKitProps {
  onBack: () => void
}

const ITEM_GLYPH: Record<KitItemType, string> = {
  hug: '\u{1FAC2}',
  reassurance: '\u{1F48C}',
  smile: '\u{1F601}',
  music: '\u{1F3A7}',
  badnight: '\u{1F319}',
  wifey: '\u{1F48D}',
}

export function EmergencyKit({ onBack }: EmergencyKitProps) {
  const { play } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const [open, setOpen] = useState<string | null>(null)

  const openKit = (id: string) => {
    if (!has('secret-emergency')) {
      discover('secret-emergency')
      toast('You opened your emergency kit. I hope you never truly need it.')
    }
    play('paper')
    setOpen(id)
  }

  const active = kitItems.find((item) => item.id === open) ?? null

  return (
    <div className="scene-shell justify-start bg-cream">
      <BackBar
        onBack={onBack}
        title={personalContent.emergencyTitle}
        className="w-full max-w-md"
      />

      <p className="mb-8 mt-2 max-w-xs text-center text-hand text-xl text-bark-soft">
        {personalContent.emergencyIntro}
      </p>

      <div className="grid w-full max-w-md grid-cols-2 gap-4 pb-[max(1.5rem,var(--safe-bottom))]">
        {kitItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => openKit(item.id)}
            className="soft-spring press-card paper-surface flex min-h-[150px] flex-col items-center justify-center gap-3 rounded-3xl px-4 py-6 text-center"
          >
            <span
              className={item.type === 'wifey' ? 'anim-heart-beat text-4xl' : 'anim-float-slow text-4xl'}
              style={{ animationDelay: `${item.id.length * 0.2}s` }}
              aria-hidden="true"
            >
              {ITEM_GLYPH[item.type]}
            </span>
            <span className="font-serif text-lg font-medium leading-tight text-plum">
              {item.label}
            </span>
            <span className="text-xs uppercase tracking-[0.18em] text-bark-soft/70">open when needed</span>
          </button>
        ))}
      </div>

      <Modal open={active !== null} onClose={() => setOpen(null)} title={active?.label ?? ''}>
        {active && (
          <div className="flex flex-col items-center gap-5 py-2 text-center">
            <span
              className={active.type === 'hug' ? 'text-6xl anim-breathe' : 'text-6xl anim-float-slow'}
              aria-hidden="true"
            >
              {ITEM_GLYPH[active.type]}
            </span>
            <p className="text-serif text-[19px] leading-relaxed text-bark">{active.message}</p>
            <p className="text-hand text-lg text-lavender-deep">it came from your husband, all the way across the distance.</p>
          </div>
        )}
      </Modal>
    </div>
  )
}
