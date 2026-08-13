import { useCallback } from 'react'
import { ArrowRight } from 'lucide-react'
import { personalContent } from '@/data/siteContent'
import { useGSAPCleanup } from '@/hooks/useGSAPCleanup'
import { useAudio } from '@/hooks/useAudio'

interface FoundYouSceneProps {
  onDone: () => void
  reduced: boolean
}

export function FoundYouScene({ onDone, reduced }: FoundYouSceneProps) {
  const { play } = useAudio()

  const rootRef = useGSAPCleanup(({ gsap }) => {
    if (reduced) {
      gsap.set('[data-found-line]', { opacity: 1 })
      gsap.set('[data-found-letter]', { opacity: 1, y: 0 })
      gsap.set('[data-found-end]', { opacity: 1 })
      return
    }

    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })

    tl.fromTo(
      '[data-found-hand]',
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.9 },
      0.4,
    )
    tl.to('[data-found-hand]', { opacity: 0, y: -8, duration: 0.6 }, 2.4)

    personalContent.foundYouLines.forEach((_line, i) => {
      tl.fromTo(
        `[data-found-line="${i}"]`,
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.9 },
        '-=0.35',
      )
      tl.to({}, { duration: 0.9 })
    })

    tl.fromTo(
      '[data-found-letter]',
      { opacity: 0, y: 34, scale: 1.1 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1.1,
        stagger: 0.09,
        ease: 'elastic.out(1, 0.6)',
      },
      '-=0.4',
    )
    tl.to('[data-found-letter]', { scale: 1.035, duration: 0.7, ease: 'sine.inOut' })
    tl.to('[data-found-letter]', { scale: 1, duration: 0.7, ease: 'sine.inOut' })

    tl.fromTo(
      '[data-found-end]',
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 1 },
      '-=0.2',
    )
    tl.fromTo(
      '[data-found-cta]',
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.8 },
      '-=0.4',
    )
  }, [reduced])

  const handleDone = useCallback(() => {
    play('chime')
    onDone()
  }, [onDone, play])

  return (
    <div
      ref={rootRef}
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-cream"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 35%, rgba(240,208,202,0.35), transparent 70%), radial-gradient(50% 40% at 20% 80%, rgba(211,200,224,0.3), transparent 70%), radial-gradient(45% 40% at 85% 70%, rgba(226,201,153,0.22), transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-md text-center">
        <p
          data-found-hand
          className="text-hand text-2xl text-plum"
          style={{ opacity: 0 }}
        >
          {personalContent.openingHandwritten}
        </p>

        <div className="mt-10 min-h-[8rem]">
          {personalContent.foundYouLines.map((line, i) => (
            <p
              key={i}
              data-found-line={i}
              className="text-serif text-2xl italic leading-relaxed text-bark"
              style={{ opacity: 0 }}
            >
              {line}
            </p>
          ))}
        </div>

        <div className="mt-6" aria-label={personalContent.foundYouReveal}>
          <h1 className="flex justify-center gap-[0.12em] text-serif text-[3.25rem] font-semibold text-plum">
            {personalContent.foundYouReveal.split('').map((char, i) => (
              <span
                key={i}
                data-found-letter
                className="inline-block"
                style={{ opacity: 0, willChange: 'transform' }}
              >
                {char}
              </span>
            ))}
          </h1>
        </div>

        <p
          data-found-end
          className="mt-8 text-hand text-2xl text-lavender-deep"
          style={{ opacity: 0 }}
        >
          {personalContent.foundYouEnd}
        </p>

        <button
          data-found-cta
          type="button"
          onClick={handleDone}
          className="soft-spring mx-auto mt-10 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-plum px-8 py-4 text-cream shadow-soft"
          style={{ opacity: 0 }}
        >
          Enter our little world
          <ArrowRight className="h-5 w-5" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  )
}
