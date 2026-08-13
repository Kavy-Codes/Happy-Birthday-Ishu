import { useCallback, useState } from 'react'
import { Lock } from 'lucide-react'
import { letters } from '@/data/letters'
import { personalContent } from '@/data/siteContent'
import { useSave } from '@/app/providers'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { Envelope } from '@/components/ui/Envelope'
import { Letter } from '@/components/ui/Letter'
import { Modal } from '@/components/ui/Modal'
import { BackBar } from '@/components/ui/BackBar'
import { ProgressIndicator } from '@/components/ui/ProgressIndicator'
import { useToast } from '@/components/ui/Toast'
import type { Letter as LetterType } from '@/types/letter'

interface LetterDrawerProps {
  onBack: () => void
}

export function LetterDrawer({ onBack }: LetterDrawerProps) {
  const { hasOpenedLetter, markLetterOpened, lettersOpenedCount } = useSave()
  const { play } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const [openLetterId, setOpenLetterId] = useState<string | null>(null)
  const [scaredOpen, setScaredOpen] = useState(false)

  const scaredUnlocked = lettersOpenedCount === letters.length

  const scaredLetter: LetterType = {
    id: 'letter-scared',
    trigger: personalContent.scaredLetterTrigger,
    title: personalContent.scaredLetterTitle,
    body: [...personalContent.scaredLetterParagraphs],
    signoff: personalContent.scaredLetterSignoff,
  }

  const openLetter = useCallback(
    (id: string) => {
      if (!hasOpenedLetter(id)) markLetterOpened(id)
      if (!has('secret-letters-all') && letters.length === lettersOpenedCount + 1) {
        discover('secret-letters-all')
      }
      play('envelope')
      setOpenLetterId(id)
    },
    [hasOpenedLetter, markLetterOpened, has, discover, lettersOpenedCount, play],
  )

  const openScaredLetter = useCallback(() => {
    play('envelope')
    setScaredOpen(true)
    if (!has('secret-scared-letter')) {
      discover('secret-scared-letter')
      toast('You opened the letter I was scared to write. I am braver now.')
    }
  }, [play, has, discover, toast])

  const handleScaredTap = useCallback(() => {
    if (scaredUnlocked) {
      openScaredLetter()
    } else {
      toast(personalContent.scaredLetterLocked)
    }
  }, [scaredUnlocked, openScaredLetter, toast])

  const activeLetter = letters.find((l) => l.id === openLetterId) ?? null

  return (
    <div className="scene-shell justify-start bg-cream">
      <BackBar
        onBack={onBack}
        title={personalContent.letterDrawerTitle}
        rightSlot={
          <ProgressIndicator
            found={lettersOpenedCount}
            total={letters.length}
            onTap={undefined}
          />
        }
      />

      <p className="mb-8 max-w-xs text-center text-hand text-xl text-bark-soft">
        {personalContent.letterDrawerIntro}
      </p>

      <div className="w-full max-w-md space-y-6 pb-[max(1.5rem,var(--safe-bottom))]">
        {letters.map((letter) => (
          <Envelope
            key={letter.id}
            title={letter.trigger}
            label={hasOpenedLetter(letter.id) ? 'opened' : 'unopened'}
            onOpen={() => openLetter(letter.id)}
          />
        ))}

        {/* the message I was scared to write */}
        {scaredUnlocked ? (
          <div className="pt-2">
            <p className="mb-4 text-center text-xs uppercase tracking-[0.24em] text-gold">
              one more, hidden at the back
            </p>
            <Envelope
              title={scaredLetter.trigger}
              label="a little more honest"
              onOpen={openScaredLetter}
            />
          </div>
        ) : (
          <button
            type="button"
            onClick={handleScaredTap}
            className="soft-spring mx-auto flex w-full max-w-[320px] flex-col items-center gap-3 rounded-2xl border border-dashed border-bark/25 bg-bark/5 px-6 py-8 text-center"
          >
            <Lock className="h-6 w-6 text-bark/40" strokeWidth={1.5} />
            <span className="font-serif text-lg text-bark/70">{personalContent.scaredLetterTitle}</span>
            <span className="text-xs uppercase tracking-[0.18em] text-bark-soft">
              {personalContent.scaredLetterLocked}
            </span>
          </button>
        )}
      </div>

      <Modal
        open={activeLetter !== null}
        onClose={() => setOpenLetterId(null)}
        title="Open When…"
      >
        {activeLetter && <Letter letter={activeLetter} />}
      </Modal>

      <Modal
        open={scaredOpen}
        onClose={() => setScaredOpen(false)}
        title={personalContent.scaredLetterTitle}
      >
        <Letter letter={scaredLetter} />
      </Modal>
    </div>
  )
}
