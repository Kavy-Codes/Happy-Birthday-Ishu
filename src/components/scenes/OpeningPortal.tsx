import { useCallback, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { gsap } from 'gsap'
import { personalContent } from '@/data/siteContent'
import { useGSAPCleanup } from '@/hooks/useGSAPCleanup'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { useToast } from '@/components/ui/Toast'
import { BirthdayBalloons } from '@/components/effects/BirthdayBalloons'
import { BirthdayGarland } from '@/components/effects/BirthdayGarland'
import { birthdayBurst } from '@/lib/celebration'

interface OpeningPortalProps {
  onEnter: () => void
  reduced: boolean
}

const PARTICLES = 14

export function OpeningPortal({ onEnter, reduced }: OpeningPortalProps) {
  const { play, startAmbient, prime } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const entering = useRef(false)
  const moonTaps = useRef(0)
  const cloudCaught = useRef(false)

  const handleMoon = useCallback(() => {
    moonTaps.current += 1
    play('paper')
    if (moonTaps.current >= 3 && !has('secret-moon')) {
      discover('secret-moon')
      toast('The moon counted every tap. It likes you back.')
      play('sparkle')
    }
  }, [has, discover, toast, play])

  const handleCloud = useCallback(() => {
    if (cloudCaught.current) return
    cloudCaught.current = true
    discover('secret-cloud')
    toast('You touched a cloud. It was soft, as promised.')
    play('sparkle')
  }, [discover, toast, play])

  const rootRef = useGSAPCleanup(({ gsap }) => {
    if (reduced) return
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } })
    tl.fromTo(
      '[data-portal-glows] > *',
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 2.4, stagger: 0.4 },
    )
    tl.fromTo(
      '[data-portal-text]',
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 1, stagger: 0.18 },
      0.8,
    )
    tl.fromTo(
      '[data-portal-cta]',
      { opacity: 0, y: 12, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.9 },
      1.4,
    )
  }, [reduced])

  const handleParticle = useCallback(() => {
    discover('secret-particle')
    toast('You caught a piece of dust mid-flight.')
    play('sparkle')
  }, [discover, toast, play])

  const handleEnter = useCallback(() => {
    if (entering.current) return
    entering.current = true
    prime()
    play('chime')
    startAmbient()
    birthdayBurst()

    if (reduced) {
      onEnter()
      return
    }

    const root = rootRef.current
    if (!root) {
      onEnter()
      return
    }
    const q = gsap.utils.selector(root)
    q('[data-portal-cta]').forEach((el) => {
      gsap.to(el, { scale: 0.94, duration: 0.12, ease: 'power1.in', yoyo: true, repeat: 1 })
    })
    gsap
      .timeline({ defaults: { ease: 'power2.inOut' } })
      .to('[data-portal-scene]', { opacity: 0, scale: 1.04, duration: 0.9 }, 0.1)
      .fromTo(
        '[data-letter-shutter]',
        { scaleY: 0, transformOrigin: 'center center' },
        { scaleY: 1, duration: 0.9 },
        0.1,
      )
      .to('[data-portal-handwritten]', { opacity: 1, duration: 0.6, ease: 'power1.out' }, 0.5)
      .add(() => onEnter())
  }, [reduced, onEnter, rootRef, play, startAmbient, prime])

  return (
    <div
      ref={rootRef}
      data-portal-scene
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-plum-deep"
    >
      {/* blurred light */}
      <div
        data-portal-glows
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div
          className="absolute -left-24 top-10 h-72 w-72 rounded-full blur-[90px]"
          style={{ background: 'rgba(237,154,166,0.22)' }}
        />
        <div
          className="absolute -right-20 bottom-16 h-80 w-80 rounded-full blur-[110px]"
          style={{ background: 'rgba(217,155,145,0.16)' }}
        />
        <div
          className="absolute left-1/2 top-1/3 h-56 w-56 -translate-x-1/2 rounded-full blur-[100px]"
          style={{ background: 'rgba(243,216,146,0.14)' }}
        />
      </div>

      {/* birthday balloons */}
      <BirthdayBalloons reduced={reduced} count={10} />

      {/* bunting along the top */}
      <div className="absolute inset-x-0 top-[max(0.75rem,var(--safe-top))]">
        <BirthdayGarland />
      </div>

      {/* dust particles */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {Array.from({ length: PARTICLES }).map((_, i) => {
          const left = (i * 61) % 100
          const size = 2 + ((i * 7) % 3)
          const delay = (i % 7) * 1.3
          return (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                left: `${left}%`,
                top: '100%',
                width: size,
                height: size,
                background: 'rgba(226,201,153,0.5)',
                animation: `drift-up ${14 + (i % 6)}s linear ${delay}s infinite`,
              }}
            />
          )
        })}
      </div>

      {/* a catchable particle (easter egg) */}
      <button
        type="button"
        aria-label="A tiny floating light"
        onClick={handleParticle}
        className="absolute right-[18%] top-[30%] h-6 w-6 cursor-pointer rounded-full"
      >
        <span
          className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            background: 'rgba(211,200,224,0.9)',
            boxShadow: '0 0 12px 4px rgba(211,200,224,0.35)',
            animation: 'twinkle 2.6s ease-in-out infinite',
          }}
        />
      </button>

      {/* a stubborn little moon (easter egg) */}
      <button
        type="button"
        aria-label="A tiny moon"
        onClick={handleMoon}
        className="absolute left-[12%] top-[16%] h-10 w-10 cursor-pointer"
      >
        <span
          className="block h-7 w-7 rounded-full"
          style={{
            background: 'radial-gradient(circle at 62% 40%, #f3e6c4, #cfa64f)',
            boxShadow: '0 0 18px 6px rgba(226,201,153,0.35)',
            animation: 'twinkle 3.2s ease-in-out infinite',
          }}
        />
      </button>

      {/* a passing cloud (easter egg) */}
      <button
        type="button"
        aria-label="A passing cloud"
        onClick={handleCloud}
        className="absolute right-[8%] top-[58%] h-8 w-14 cursor-pointer"
      >
        <span
          className="block h-5 w-12 rounded-full"
          style={{
            background: 'rgba(211,200,224,0.35)',
            boxShadow: '0 0 16px 8px rgba(211,200,224,0.18)',
            animation: 'twinkle 4.1s ease-in-out infinite',
          }}
        />
      </button>

      {/* center content */}
      <div className="relative z-10 max-w-sm text-center">
        <p
          data-portal-text
          className="text-xs uppercase tracking-[0.34em] text-butter/80"
        >
          happy birthday, ishu
        </p>
        <h1
          data-portal-text
          className="mt-4 text-serif text-3xl leading-tight text-cream sm:text-4xl"
        >
          {personalContent.openingLine}
        </h1>
        <p data-portal-text className="mt-3 text-hand text-2xl text-coral-soft/90">
          {personalContent.openingSubtitle}
        </p>

        <button
          data-portal-cta
          type="button"
          onClick={handleEnter}
          className="soft-spring mt-10 inline-flex min-h-[52px] items-center gap-2 rounded-full border border-cream/25 bg-cream/10 px-8 py-4 text-cream backdrop-blur-sm"
        >
          {personalContent.openingCta}
          <ArrowRight className="h-5 w-5" strokeWidth={1.6} />
        </button>
      </div>

      {/* letter-opening shutter */}
      <div
        data-letter-shutter
        className="pointer-events-none absolute inset-0 z-20 bg-cream"
        style={{ transform: 'scaleY(0)', transformOrigin: 'center' }}
      />

      {/* handwritten line after tap */}
      <p
        data-portal-handwritten
        className="absolute bottom-[max(2.5rem,var(--safe-bottom))] left-0 right-0 z-30 text-center text-hand text-xl text-bark"
        style={{ opacity: 0 }}
      >
        {personalContent.openingHandwritten}
      </p>
    </div>
  )
}
