import { useCallback, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { animate } from 'animejs'
import { jarReasons } from '@/data/jar'
import { personalContent } from '@/data/siteContent'
import { useSave } from '@/app/providers'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { useToast } from '@/components/ui/Toast'
import { BackBar } from '@/components/ui/BackBar'

interface ReasonJarProps {
  onBack: () => void
  reduced: boolean
}

export function ReasonJar({ onBack, reduced }: ReasonJarProps) {
  const { jarNotes, markJarNote } = useSave()
  const { play } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const [note, setNote] = useState<string | null>(null)
  const [allDone, setAllDone] = useState(false)
  const jarRef = useRef<HTMLButtonElement | null>(null)

  const seen = new Set(jarNotes)
  const remaining = jarReasons.filter((_, i) => !seen.has(`jar-${i}`))

  const draw = useCallback(() => {
    if (allDone) return
    if (remaining.length === 0) {
      setAllDone(true)
      discover('secret-jar-empty')
      toast('You drew every reason. You already know the one underneath it all.')
      play('chime')
      if (!reduced) {
        confetti({ particleCount: 90, spread: 80, origin: { y: 0.5 }, colors: ['#e7b8b0', '#c9a96a', '#b6a6c9', '#f0d0ca'] })
      }
      setNote(jarReasons[jarReasons.length - 1])
      return
    }

    const pick = remaining[Math.floor(Math.random() * remaining.length)]
    const index = jarReasons.indexOf(pick)
    markJarNote(`jar-${index}`)
    setNote(pick)

    if (!has('secret-jar')) {
      discover('secret-jar')
      toast('One reason out of a hundred. There are 99 more in the jar.')
    }
    play('paper')

    if (!reduced && jarRef.current) {
      animate(jarRef.current, {
        rotate: [0, -8, 8, -6, 6, 0],
        duration: 500,
        ease: 'inOutQuad',
      })
    }
  }, [remaining, allDone, markJarNote, has, discover, toast, play, reduced, setNote])

  const seenCount = jarNotes.length

  return (
    <div className="scene-shell justify-start bg-cream">
      <BackBar
        onBack={onBack}
        title={personalContent.jarTitle}
        className="w-full max-w-md"
        rightSlot={
          <span className="px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-bark-soft">
            {seenCount} / {jarReasons.length} drawn
          </span>
        }
      />

      <p className="mb-6 mt-2 max-w-xs text-center text-hand text-xl text-bark-soft">
        {personalContent.jarIntro}
      </p>

      <div className="flex w-full max-w-md flex-1 flex-col items-center pb-[max(1.5rem,var(--safe-bottom))]">
        {/* the jar */}
        <button
          ref={jarRef}
          type="button"
          onClick={draw}
          aria-label="Draw a reason from the jar"
          className="soft-spring relative mt-2 flex h-64 w-52 items-end justify-center"
        >
          {/* lid */}
          <span
            className="absolute left-1/2 top-4 h-8 w-44 -translate-x-1/2 rounded-lg"
            style={{ background: 'linear-gradient(180deg, #e2c999, #c9a96a)', boxShadow: '0 4px 10px rgba(61,48,39,0.25)' }}
            aria-hidden="true"
          />
          {/* body */}
          <span
            className="absolute left-1/2 top-10 h-52 w-44 -translate-x-1/2 rounded-b-[42%] rounded-t-[12px]"
            style={{
              background: 'linear-gradient(160deg, rgba(214,206,231,0.75), rgba(182,166,201,0.35))',
              border: '2px solid rgba(141,123,166,0.5)',
              boxShadow: 'inset 0 0 24px rgba(255,255,255,0.35), 0 12px 24px rgba(61,48,39,0.15)',
            }}
            aria-hidden="true"
          />
          {/* folded notes inside */}
          {Array.from({ length: 7 }).map((_, i) => (
            <span
              key={i}
              className="absolute bottom-16 w-14 rounded-sm bg-cream-paper"
              style={{
                height: `${16 + (i % 3) * 5}px`,
                left: `${28 + i * 16}px`,
                transform: `rotate(${(i % 2 === 0 ? -1 : 1) * (8 + i * 4)}deg)`,
                boxShadow: '0 2px 4px rgba(61,48,39,0.2)',
              }}
              aria-hidden="true"
            />
          ))}
          {/* sparkle on the jar */}
          <span className="anim-heart-beat absolute left-7 top-14 text-2xl text-blush-dust" aria-hidden="true">♡</span>
          <span className="absolute bottom-6 text-center text-xs uppercase tracking-[0.24em] text-bark-soft">
            tap to draw
          </span>
        </button>

        {/* the note */}
        <div className="mt-8 flex min-h-[130px] w-full items-center justify-center">
          {note ? (
            <div
              key={note}
              className="paper-surface w-full max-w-sm rounded-2xl px-6 py-5 text-center shadow-paper anim-fade-in"
            >
              <p className="text-serif text-[17px] leading-relaxed text-bark">“{note}”</p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-lavender-deep">
                reason {jarReasons.indexOf(note) + 1} of {jarReasons.length}
              </p>
            </div>
          ) : (
            <p className="text-hand text-xl text-bark-soft">{allDone ? personalContent.jarEmpty : 'a reason, waiting for you'}</p>
          )}
        </div>
      </div>
    </div>
  )
}
