import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Star } from 'lucide-react'
import { personalContent } from '@/data/siteContent'
import { isFinalUnlocked } from '@/lib/unlock'
import { useSave } from '@/app/providers'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { useToast } from '@/components/ui/Toast'
import { soundEngine } from '@/lib/audio'
import { SoftButton } from '@/components/ui/SoftButton'
import { BackBar } from '@/components/ui/BackBar'
import { Envelope } from '@/components/ui/Envelope'
import { BirthdayCake } from '@/components/effects/BirthdayCake'
import { BirthdayConfetti } from '@/components/effects/BirthdayConfetti'
import { bigBirthdayBurst } from '@/lib/celebration'
import { cn } from '@/lib/utils'

interface FinalLetterProps {
  onBack: () => void
  reduced: boolean
  onComplete: () => void
}

const STAGES = ['envelope', 'letter', 'wish', 'reveal', 'finish'] as const
type Stage = (typeof STAGES)[number]

export function FinalLetter({ onBack, reduced, onComplete }: FinalLetterProps) {
  const { state } = useSave()
  const { play, playGolden } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()

  const [stage, setStage] = useState<Stage>('envelope')
  const openedRef = useRef(false)
  const completedRef = useRef(false)
  const rootRef = useRef<HTMLDivElement | null>(null)

  const unlocked = isFinalUnlocked(state)

  // Golden Brown plays from the moment the letter opens,
  // and the ambient music comes back when she leaves.
  useEffect(() => {
    playGolden()
  }, [playGolden])

  useEffect(() => {
    return () => soundEngine.restoreAmbient()
  }, [])

  useEffect(() => {
    if (stage === 'finish' && !completedRef.current) {
      completedRef.current = true
      bigBirthdayBurst()
      onComplete()
    }
  }, [stage, onComplete])

  const handleEnvelope = useCallback(() => {
    if (!unlocked) return
    openedRef.current = true
    play('envelope')
    playGolden()
    setStage('letter')
  }, [unlocked, play, playGolden])

  const handleCakeBlown = useCallback(() => {
    bigBirthdayBurst()
    setStage('reveal')
  }, [])

  // Crossfade the reveal: the question gives way to her name, lit up.
  useEffect(() => {
    if (stage === 'reveal') {
      const el = rootRef.current
      if (!el || reduced) return
      const question = el.querySelector('[data-bday-question]')
      const name = el.querySelector('[data-bday-name]')
      if (question && name) {
        const tl = gsap.timeline()
        tl.to(question, { opacity: 0, duration: 0.8, ease: 'power2.inOut' }, 0.6)
        tl.fromTo(
          name,
          { opacity: 0, y: 20, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 1.1, ease: 'power2.out' },
          1.3,
        )
        tl.fromTo(
          el.querySelector('[data-bday-era]'),
          { opacity: 0 },
          { opacity: 1, duration: 1 },
          2.3,
        )
        tl.fromTo(
          el.querySelector('[data-bday-line]'),
          { opacity: 0 },
          { opacity: 1, duration: 1 },
          3.1,
        )
      }
    }
  }, [stage, reduced])

  const handleFinalLine = useCallback(() => {
    if (!has('secret-forever')) {
      discover('secret-forever')
      toast('You found the word that runs under everything here: forever.')
      play('sparkle')
    }
  }, [has, discover, toast, play])

  const handleCornerSparkle = useCallback(() => {
    if (!has('secret-final-scene')) {
      discover('secret-final-scene')
      toast('Even the final scene keeps one last small secret.')
      play('sparkle')
    }
  }, [has, discover, toast, play])

  if (!unlocked) {
    return (
      <div className="scene-shell bg-cream">
        <BackBar onBack={onBack} />
        <div className="w-full max-w-md text-center">
          <p className="text-hand text-2xl text-bark">{personalContent.finalLocked}</p>
          <p className="mt-3 text-sm text-bark-soft">
            {personalContent.finalLockedHint} The world is keeping this for you.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={rootRef}
      className="relative flex min-h-dvh flex-col overflow-hidden bg-cream"
    >
      {/* a small corner secret */}
      <button
        type="button"
        onClick={handleCornerSparkle}
        aria-label="A tiny sparkle in the corner"
        className="absolute right-4 top-[max(4.5rem,var(--safe-top))] z-20 h-6 w-6 cursor-pointer"
      >
        <Star className="anim-twinkle h-4 w-4 text-gold" strokeWidth={1.4} />
      </button>

      <BackBar onBack={onBack} title={personalContent.finalLetterTitle} className="px-4" />

      {stage === 'envelope' && (
        <div className="flex flex-1 flex-col items-center justify-center px-5 pb-[max(1.5rem,var(--safe-bottom))]">
          <div className="w-full max-w-md text-center">
            <p className="mb-6 text-hand text-2xl text-bark">
              {personalContent.finalLocked} It\u2019s open now.
            </p>
            <Envelope title="Open your birthday letter" onOpen={handleEnvelope} />
          </div>
        </div>
      )}

      {stage === 'letter' && (
        <div className="flex flex-1 flex-col overflow-hidden">
          <p className="mb-2 text-center text-[11px] uppercase tracking-[0.24em] text-gold">
            for the birthday girl
          </p>
          <div className="flex-1 overflow-y-auto px-5 pb-4">
            <div className="mx-auto w-full max-w-md pb-8 pt-2 text-center">
              {personalContent.finalLetterParagraphs.map((line, i) => (
                <LetterLine key={i} text={line} />
              ))}
            </div>
          </div>
          <div className="shrink-0 px-5 pb-[max(1.5rem,var(--safe-bottom))]">
            <SoftButton variant="ghost" size="md" onClick={() => setStage('wish')} className="w-full">
              now make a wish
            </SoftButton>
          </div>
        </div>
      )}

      {stage === 'wish' && (
        <div className="relative flex flex-1 flex-col items-center justify-center overflow-y-auto px-5 pb-[max(1.5rem,var(--safe-bottom))]">
          <BirthdayConfetti count={14} className="opacity-50" />
          <p className="mb-6 text-hand text-2xl leading-snug text-bark">
            here\u2019s your cake, birthday girl.
          </p>
          <BirthdayCake onBlown={handleCakeBlown} reduced={reduced} />
          <p className="mx-auto mt-10 max-w-xs text-center text-sm text-bark-soft">
            {personalContent.birthdayWishHint}
          </p>
        </div>
      )}

      {stage === 'reveal' && (
        <div className="relative flex flex-1 flex-col items-center justify-center px-5 pb-[max(1.5rem,var(--safe-bottom))]">
          <BirthdayConfetti count={20} className="opacity-60" />
          <div className="w-full max-w-md text-center">
              <p
                data-bday-question
                className="text-serif text-2xl italic text-bark anim-fade-in"
              >
                {personalContent.finalQuestion}
              </p>

              <h1
                data-bday-name
                className="anim-wish-glow mt-8 text-serif text-[2.6rem] font-semibold leading-tight text-plum"
                style={reduced ? {} : { opacity: 0 }}
              >
                <span className="whitespace-nowrap">
                  {personalContent.finalAnswer}
                </span>
                <span className="mt-1 block text-blush-dust">
                  {personalContent.finalAnswerName}
                </span>
              </h1>

              <p
                data-bday-era
                className="mx-auto mt-6 max-w-sm text-hand text-2xl leading-snug text-lavender-deep"
                style={reduced ? {} : { opacity: 0 }}
              >
                {personalContent.finalEra}
              </p>

              <button
                type="button"
                data-bday-line
                onClick={handleFinalLine}
                className="mt-6 text-serif text-xl font-medium text-gold"
                style={reduced ? {} : { opacity: 0 }}
              >
                {personalContent.finalLine}
              </button>

              <SoftButton
                variant="cream"
                size="md"
                onClick={() => setStage('finish')}
                className="mt-10"
              >
                one last thing
              </SoftButton>
          </div>
        </div>
      )}

      {stage === 'finish' && (
        <div className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-5 pb-[max(1.5rem,var(--safe-bottom))]">
          <BirthdayConfetti count={26} />
          <div className="w-full max-w-md text-center anim-fade-in">
            <p className="text-hand text-3xl text-bark">
              happy birthday, {personalContent.wifeName} ❤️
            </p>
            <p className="mt-4 text-hand text-2xl leading-snug text-bark-soft">
              {personalContent.birthdayWishFrom}
            </p>
            <p className="mt-6 text-sm text-bark-soft/70">
              The end of this version. There will always be more corners to find.
            </p>
            <SoftButton variant="cream" size="lg" onClick={onBack} className="mt-8">
              Return to the world
            </SoftButton>
          </div>
        </div>
      )}
    </div>
  )
}

interface LetterLineProps {
  text: string
}

/**
 * One line of the letter. A line wrapped in * * is the heart of it — it gets
 * the glowing, emphasised treatment. Everything else stays exactly as it was
 * written.
 */
function LetterLine({ text }: LetterLineProps) {
  const highlighted = text.startsWith('*') && text.endsWith('*')
  const content = highlighted ? text.slice(1, -1) : text

  if (content === '') {
    return <div className="h-4" aria-hidden="true" />
  }

  if (highlighted) {
    return (
      <p
        data-letter-line
        className={cn(
          'anim-wish-glow my-5 px-1 text-serif text-[22px] font-semibold leading-snug text-plum',
        )}
      >
        {content}
      </p>
    )
  }

  return (
    <p
      data-letter-line
      className="py-[3px] text-serif text-[18px] italic leading-relaxed text-bark"
    >
      {content}
    </p>
  )
}