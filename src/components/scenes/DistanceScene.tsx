import { useCallback, useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Heart } from 'lucide-react'
import { personalContent } from '@/data/siteContent'
import { useSave } from '@/app/providers'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { useToast } from '@/components/ui/Toast'
import { useGSAPCleanup } from '@/hooks/useGSAPCleanup'
import { BackBar } from '@/components/ui/BackBar'
import { SoftButton } from '@/components/ui/SoftButton'

interface DistanceSceneProps {
  onBack: () => void
  reduced: boolean
}

gsap.registerPlugin(ScrollTrigger)

type DistanceStep = 'idle' | 'calculating' | 'trying' | 'illegal' | 'until' | 'done'

const HEART_BURSTS = [
  { left: '38%', delay: 0 },
  { left: '50%', delay: 0.12 },
  { left: '62%', delay: 0.24 },
  { left: '44%', delay: 0.36 },
  { left: '56%', delay: 0.48 },
  { left: '48%', delay: 0.6 },
]

export function DistanceScene({ onBack, reduced }: DistanceSceneProps) {
  const { setDistanceVisited } = useSave()
  const visitedRef = useRef(false)

  const rootRef = useGSAPCleanup(
    ({ gsap }) => {
      const stage = rootRef.current
      if (!stage) return

      const leftPoint = stage.querySelector('[data-point="left"]')
      const rightPoint = stage.querySelector('[data-point="right"]')
      const line = stage.querySelector('[data-distance-line]')
      const glow = stage.querySelector('[data-merge-glow]')
      const shock = stage.querySelector('[data-merge-shock]')
      const bg = stage.querySelector('[data-distance-bg]')
      const bursts = stage.querySelectorAll('[data-heart-burst]')

      if (!leftPoint || !rightPoint || !line || !glow || !shock || !bg) return

      if (reduced) {
        gsap.set(leftPoint, { xPercent: 0, left: '50%' })
        gsap.set(rightPoint, { xPercent: 0, left: '50%' })
        gsap.set(line, { opacity: 0 })
        gsap.set(glow, { opacity: 0.9 })
        gsap.set('[data-distance-line-0]', { opacity: 1 })
        gsap.set('[data-distance-line-1]', { opacity: 1 })
        gsap.set('[data-distance-line-2]', { opacity: 1 })
        gsap.set('[data-distance-bg]', {
          background: 'radial-gradient(60% 60% at 50% 50%, rgba(226,201,153,0.35), #2c2137 75%)',
        })
        return
      }

      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.6,
          onUpdate: (self) => {
            if (self.progress > 0.96 && !visitedRef.current) {
              visitedRef.current = true
              setDistanceVisited()
            }
          },
        },
      })

      // points converge to center, with a tiny overshoot at the touch
      tl.fromTo(
        leftPoint,
        { left: '18%', scale: 1 },
        { left: '46%', scale: 1.18, duration: 1 },
        0,
      )
      tl.fromTo(
        rightPoint,
        { left: '82%', scale: 1 },
        { left: '54%', scale: 1.18, duration: 1 },
        0,
      )
      tl.to(leftPoint, { left: '48%', duration: 0.08 }, 0.94)
      tl.to(rightPoint, { left: '52%', duration: 0.08 }, 0.94)
      tl.to(leftPoint, { scale: 1.4, duration: 0.06 }, 1)
      tl.to(rightPoint, { scale: 1.4, duration: 0.06 }, 1)

      // line warms from dim to golden
      tl.fromTo(
        line,
        { opacity: 0.35 },
        { opacity: 0.2, duration: 0.9 },
        0.1,
      )
      tl.fromTo(
        line,
        { background: 'rgba(182,166,201,0.8)' },
        { background: 'rgba(226,201,153,0.95)', duration: 1 },
        0.1,
      )
      tl.to(line, { opacity: 0, duration: 0.06 }, 0.99)

      // background shifts from night into a warm dusk
      tl.fromTo(
        bg,
        { background: 'linear-gradient(180deg, #1d1626 0%, #2c2137 100%)' },
        { background: 'radial-gradient(70% 70% at 50% 55%, rgba(226,201,153,0.28), #2c2137 80%)', duration: 1 },
        0.15,
      )

      // captions
      tl.fromTo('[data-distance-line-0]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.15 }, 0.02)
      tl.to('[data-distance-line-0]', { opacity: 0, y: -10, duration: 0.15 }, 0.28)
      tl.fromTo('[data-distance-line-1]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.15 }, 0.32)
      tl.to('[data-distance-line-1]', { opacity: 0, y: -10, duration: 0.15 }, 0.58)
      tl.fromTo('[data-distance-line-2]', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.15 }, 0.62)
      tl.to('[data-distance-line-2]', { opacity: 0, y: -10, duration: 0.15 }, 0.86)

      // merge: glow blooms, shockwave ripples, hearts burst
      tl.fromTo(glow, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.1, ease: 'power2.out' }, 0.98)
      tl.to(glow, { opacity: 0, scale: 1.8, duration: 0.12 }, 1.02)
      tl.fromTo(shock, { opacity: 0.9, scale: 0.3 }, { opacity: 0, scale: 2.6, duration: 0.25 }, 1.0)
      bursts.forEach((b, i) => {
        tl.fromTo(
          b,
          { opacity: 0, scale: 0.4 },
          { opacity: 1, scale: 1, duration: 0.08, ease: 'power2.out' },
          1.02 + i * 0.02,
        )
        tl.to(b, { opacity: 0, y: -60, duration: 0.3 }, 1.08 + i * 0.02)
      })
    },
    [reduced, setDistanceVisited],
  )

  const goBack = useCallback(() => onBack(), [onBack])

  useEffect(() => {
    if (reduced && !visitedRef.current) {
      visitedRef.current = true
      setDistanceVisited()
    }
  }, [reduced, setDistanceVisited])

  return (
    <div ref={rootRef} className="relative">
      <div className={reduced ? 'relative bg-plum-deep' : 'relative h-[280vh] bg-plum-deep'}>
        <div className="sticky top-0 flex h-dvh w-full flex-col overflow-hidden bg-plum-deep">
          <BackBar
            onBack={goBack}
            title="The Distance"
            className="px-4"
            rightSlot={
              <span className="px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-cream/60">
                keep scrolling
              </span>
            }
          />

          <div
            data-distance-bg
            className="pointer-events-none absolute inset-0"
            style={{ background: 'linear-gradient(180deg, #1d1626 0%, #2c2137 100%)' }}
            aria-hidden="true"
          />

          {/* deep-field stars */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            {DISTANCE_STARS.map((s, i) => (
              <span
                key={i}
                className="anim-distance-star absolute h-[3px] w-[3px] rounded-full"
                style={{
                  left: `${s.left}%`,
                  top: `${s.top}%`,
                  background: s.warm ? 'rgba(226,201,153,0.9)' : 'rgba(211,200,224,0.9)',
                  boxShadow: `0 0 ${6 + s.size}px ${s.warm ? 'rgba(226,201,153,0.5)' : 'rgba(211,200,224,0.5)'}`,
                  animationDelay: `${s.delay}s`,
                  animationDuration: `${5 + s.size}s`,
                }}
              />
            ))}
          </div>

          <div className="relative z-10 flex flex-1 flex-col items-center justify-center">
            {/* captions */}
            <div className="mb-10 min-h-[4.5rem] text-center">
              <p data-distance-line-0 className="text-serif text-xl italic text-cream/90" style={{ opacity: 0 }}>
                {personalContent.distanceLines[0]}
              </p>
              <p data-distance-line-1 className="text-serif text-xl italic text-cream/90" style={{ opacity: 0 }}>
                {personalContent.distanceLines[1]}
              </p>
              <p data-distance-line-2 className="text-serif text-xl font-medium not-italic text-gold-soft" style={{ opacity: 0 }}>
                {personalContent.distanceLines[2]}
              </p>
            </div>

            {/* the two lights */}
            <div className="relative h-24 w-full max-w-md">
              {/* connecting line */}
              <span
                data-distance-line
                className="absolute left-[18%] right-[18%] top-1/2 h-[3px] -translate-y-1/2 rounded-full"
                style={{ background: 'rgba(182,166,201,0.8)' }}
                aria-hidden="true"
              />

              <span
                data-point="left"
                className="absolute top-1/2 flex -translate-y-1/2 flex-col items-center"
                style={{ left: '18%' }}
              >
                <span className="relative flex h-6 w-6 items-center justify-center">
                  <span className="anim-distance-pulse absolute inset-0 rounded-full" style={{ background: '#b6a6c9' }} aria-hidden="true" />
                  <span className="anim-distance-ring absolute inset-0 rounded-full border-2 border-[#b6a6c9]" style={{ animationDelay: '0.9s' }} aria-hidden="true" />
                  <span className="block h-4 w-4 rounded-full" style={{ background: '#b6a6c9', boxShadow: '0 0 20px 6px rgba(182,166,201,0.55)' }} />
                </span>
                <span className="mt-2 text-xs tracking-[0.14em] text-cream/70">
                  {personalContent.husbandName.toUpperCase()}
                </span>
              </span>

              <span
                data-point="right"
                className="absolute top-1/2 flex -translate-y-1/2 flex-col items-center"
                style={{ left: '82%' }}
              >
                <span className="relative flex h-6 w-6 items-center justify-center">
                  <span className="anim-distance-pulse absolute inset-0 rounded-full" style={{ background: '#e7b8b0' }} aria-hidden="true" />
                  <span className="anim-distance-ring absolute inset-0 rounded-full border-2 border-[#e7b8b0]" style={{ animationDelay: '0.3s' }} aria-hidden="true" />
                  <span className="block h-4 w-4 rounded-full" style={{ background: '#e7b8b0', boxShadow: '0 0 20px 6px rgba(231,184,176,0.55)' }} />
                </span>
                <span className="mt-2 text-xs tracking-[0.14em] text-cream/70">
                  {personalContent.wifeName.toUpperCase()}
                </span>
              </span>

              {/* merge glow */}
              <span
                data-merge-glow
                className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{
                  background: 'radial-gradient(circle, rgba(255,236,200,0.95), rgba(226,201,153,0.4) 55%, rgba(226,201,153,0) 72%)',
                  opacity: 0,
                }}
                aria-hidden="true"
              />
              <span
                data-merge-shock
                className="absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gold-soft"
                style={{ opacity: 0 }}
                aria-hidden="true"
              />

              {/* heart bursts */}
              {HEART_BURSTS.map((h, i) => (
                <span
                  key={i}
                  data-heart-burst
                  className="absolute top-1/2 -translate-y-1/2 text-lg text-blush-dust"
                  style={{ left: h.left, opacity: 0, animationDelay: `${h.delay}s` }}
                  aria-hidden="true"
                >
                  ♡
                </span>
              ))}
            </div>

            {reduced && (
              <p className="mt-10 text-center text-hand text-2xl text-lavender-soft">
                You and me, one light.
              </p>
            )}
          </div>
        </div>
      </div>

      <RemoveDistance onBack={onBack} />
    </div>
  )
}

function RemoveDistance({ onBack }: { onBack: () => void }) {
  const { play, playGolden } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const [step, setStep] = useState<DistanceStep>('idle')
  const timers = useRef<number[]>([])

  useEffect(() => {
    const current = timers
    return () => current.current.forEach((t) => window.clearTimeout(t))
  }, [])

  const later = (ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms))
  }

  const start = useCallback(() => {
    if (step !== 'idle') return
    play('paper')
    later(100, () => setStep('calculating'))
    later(1100, () => setStep('trying'))
    later(2300, () => setStep('illegal'))
    later(3600, () => {
      setStep('until')
      playGolden()
    })
    later(5400, () => {
      setStep('done')
      if (!has('secret-distance')) {
        discover('secret-distance')
        toast('Still illegal to teleport. The love is not, though.')
      }
    })
  }, [step, play, playGolden, has, discover, toast])

  const lines = personalContent.distanceButtonLines

  return (
    <section className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-plum-deep px-6 py-[max(1.5rem,var(--safe-bottom))]">
      {/* rising particles behind the whole sequence */}
      {step !== 'idle' && (
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {RISING.map((r, i) => (
            <span
              key={i}
              className="anim-particle-rise absolute bottom-[-10%] rounded-full"
              style={{
                left: `${r.left}%`,
                width: r.size,
                height: r.size,
                background: r.warm ? 'rgba(226,201,153,0.6)' : 'rgba(231,184,176,0.55)',
                animationDelay: `${r.delay}s`,
                animationDuration: `${3.5 + r.speed}s`,
              }}
            />
          ))}
        </div>
      )}

      {step === 'idle' && (
        <div className="anim-fade-in flex flex-col items-center text-center">
          <p className="max-w-xs text-hand text-2xl text-cream/80">
            You got the lights together. Now for the actual problem.
          </p>
          <button
            type="button"
            onClick={start}
            className="anim-distance-bob soft-spring mt-8 inline-flex min-h-[54px] items-center gap-2 rounded-full border border-gold/40 bg-gold/15 px-8 py-3 text-sm font-medium tracking-[0.18em] text-gold-soft"
          >
            <Heart className="anim-heart-beat h-4 w-4" strokeWidth={1.8} />
            REMOVE DISTANCE
          </button>
        </div>
      )}

      {step !== 'idle' && (
        <div
          key={step}
          className="flex min-h-[60dvh] flex-col items-center justify-center text-center"
        >
          {/* a living status line for the early steps */}
          {step === 'calculating' && (
            <div className="anim-fade-in mb-8">
              <span className="text-hand text-lg text-cream/50">scanning the kilometres</span>
            </div>
          )}
          {step === 'trying' && (
            <div className="anim-fade-in mb-8 flex items-center gap-1">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="anim-dot-hop h-2 w-2 rounded-full bg-gold-soft"
                  style={{ animationDelay: `${i * 0.18}s` }}
                  aria-hidden="true"
                />
              ))}
              <span className="ml-3 text-hand text-lg text-cream/50">negotiating with physics</span>
            </div>
          )}
          {step === 'illegal' && (
            <div className="anim-bounce-sad mb-8 text-5xl" aria-hidden="true">
              😔
            </div>
          )}

          <p className="relative overflow-hidden text-serif text-2xl italic leading-snug text-cream/90">
            {step === 'done' ? (
              <span className="text-gold-soft anim-always-glow">{lines[3]}</span>
            ) : step === 'calculating' ? (
              <span className="text-shimmer">{lines[0]}</span>
            ) : step === 'trying' ? (
              lines[1]
            ) : step === 'until' ? (
              lines[2]
            ) : (
              lines[2]
            )}
            {step !== 'done' && (
              <span
                className="absolute left-0 top-0 h-full w-16"
                style={{
                  background: 'linear-gradient(100deg, transparent, rgba(255,250,240,0.7), transparent)',
                  animation: 'scan-beam 1.6s ease-in-out infinite',
                }}
                aria-hidden="true"
              />
            )}
          </p>

          {step === 'done' && (
            <div className="anim-rise mt-10 flex flex-col items-center">
              <div className="flex items-center gap-4">
                <span
                  className="anim-distance-pulse flex h-3 w-3 rounded-full"
                  style={{ background: '#b6a6c9', boxShadow: '0 0 14px 4px rgba(182,166,201,0.55)' }}
                  aria-hidden="true"
                />
                <span className="relative h-px w-16 bg-cream/40" aria-hidden="true">
                  <span
                    className="absolute -top-px left-0 h-[3px] w-full bg-gradient-to-r from-[#b6a6c9] via-gold-soft to-[#e7b8b0]"
                    style={{ boxShadow: '0 0 12px rgba(226,201,153,0.8)' }}
                  />
                </span>
                <Heart className="anim-heart-beat h-6 w-6 text-blush-dust" strokeWidth={1.6} />
                <span className="relative h-px w-16 bg-cream/40" aria-hidden="true">
                  <span
                    className="absolute -top-px left-0 h-[3px] w-full bg-gradient-to-r from-[#e7b8b0] via-gold-soft to-[#b6a6c9]"
                    style={{ boxShadow: '0 0 12px rgba(226,201,153,0.8)' }}
                  />
                </span>
                <span
                  className="anim-distance-pulse flex h-3 w-3 rounded-full"
                  style={{ background: '#e7b8b0', boxShadow: '0 0 14px 4px rgba(231,184,176,0.55)', animationDelay: '0.6s' }}
                  aria-hidden="true"
                />
              </div>
              <p className="mt-5 max-w-xs text-hand text-2xl leading-snug text-gold-soft">
                {personalContent.distanceEnd}
              </p>
              <p className="mt-3 max-w-xs text-hand text-lg leading-snug text-cream/60">
                {personalContent.distanceDates}
              </p>
              <p className="anim-always-glow mt-6 text-xs uppercase tracking-[0.22em] text-gold-soft">
                {personalContent.husbandName} · {personalContent.wifeName} · always
              </p>
              <SoftButton variant="ghost" size="md" onClick={onBack} className="mt-10 border-cream/20 text-cream">
                Back to the world
              </SoftButton>
            </div>
          )}

          {step !== 'done' && (
            <p className="mt-10 text-[11px] uppercase tracking-[0.2em] text-cream/35">
              {step === 'until' ? 'this one is real' : 'we are still trying'}
            </p>
          )}
        </div>
      )}
    </section>
  )
}

const DISTANCE_STARS = Array.from({ length: 18 }, (_, i) => ({
  left: (i * 37 + 11) % 96,
  top: (i * 23 + 5) % 70,
  size: 1 + (i % 3),
  warm: i % 4 === 0,
  delay: (i % 7) * 0.5,
}))

const RISING = Array.from({ length: 14 }, (_, i) => ({
  left: (i * 41 + 13) % 96,
  size: 3 + (i % 4),
  warm: i % 3 === 0,
  delay: (i % 9) * 0.55,
  speed: (i % 5) * 0.7,
}))
