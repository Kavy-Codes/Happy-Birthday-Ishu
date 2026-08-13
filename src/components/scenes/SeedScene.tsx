import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { personalContent } from '@/data/siteContent'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { useToast } from '@/components/ui/Toast'
import { useGSAPCleanup } from '@/hooks/useGSAPCleanup'
import { BackBar } from '@/components/ui/BackBar'
import { cn } from '@/lib/utils'

interface SeedSceneProps {
  onBack: () => void
  reduced: boolean
}

gsap.registerPlugin(ScrollTrigger)

const SEED_LINES = [
  'You came into my life\u2026',
  'And slowly became part of it\u2026',
  'Then somehow\u2026',
  'You became someone I couldn\u2019t imagine it without.',
  'Thank you for growing with me.',
]

const MOTES = Array.from({ length: 9 }, (_, i) => ({
  left: 14 + ((i * 23) % 72),
  delay: (i % 6) * 0.8,
  duration: 4.4 + (i % 4) * 0.7,
  size: 3 + (i % 3) * 2,
}))

const FIREFLIES = Array.from({ length: 6 }, (_, i) => ({
  left: 12 + ((i * 29) % 76),
  top: 22 + ((i * 17) % 52),
  delay: (i % 4) * 1.1,
}))

const PETALS = Array.from({ length: 7 }, (_, i) => ({
  left: (i * 29 + 8) % 88,
  delay: (i % 5) * 1.4,
  duration: 6.5 + (i % 3) * 1.2,
}))

const MOTES_FINAL = Array.from({ length: 10 }, (_, i) => ({
  left: 10 + ((i * 21) % 80),
  delay: (i % 5) * 0.9,
  duration: 4 + (i % 4) * 0.9,
  size: 3 + (i % 3) * 2,
}))

export function SeedScene({ onBack, reduced }: SeedSceneProps) {
  const { play } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const [growth, setGrowth] = useState(reduced ? 1 : 0)
  const stage = Math.min(4, Math.floor(growth * 5))
  const rootRef = useRef<HTMLDivElement | null>(null)
  const reported = useRef(false)

  useGSAPCleanup(
    ({ gsap }) => {
      if (reduced) {
        setGrowth(1)
        return
      }
      const stageEl = rootRef.current
      if (!stageEl) return
      gsap.to({ v: 0 }, {
        v: 1,
        scrollTrigger: {
          trigger: stageEl,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          onUpdate: (self) => {
            setGrowth(self.progress)
            if (self.progress > 0.97 && !reported.current) {
              reported.current = true
            }
          },
        },
      })
    },
    [reduced],
  )

  useEffect(() => {
    if (stage === 4 && !reported.current) {
      reported.current = true
      play('chime')
      if (!has('secret-seed')) {
        discover('secret-seed')
        toast('You grew something by just being here. That is very you.')
      }
    }
  }, [stage, play, has, discover, toast])

  const seedOpacity = stage >= 0 ? 1 : 0
  const sproutOpacity = stage >= 1 ? 1 : 0
  const plantOpacity = stage >= 2 ? 1 : 0
  const flowerOpacity = stage >= 3 ? 1 : 0
  const treeOpacity = stage >= 4 ? 1 : 0

  const stemHeight = Math.max(4, growth * 58)
  const stemHeightPct = `${stemHeight}%`

  return (
    <>
    <div ref={rootRef} className={reduced ? 'relative min-h-dvh bg-plum-deep' : 'relative h-[320vh] bg-plum-deep'}>
      <div className="sticky top-0 flex h-dvh w-full flex-col overflow-hidden bg-gradient-to-b from-cream via-blush-soft/60 to-plum-deep">
        <BackBar
          onBack={onBack}
          title={personalContent.seedTitle}
          className="px-4"
          rightSlot={<span className="px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-bark-soft">keep scrolling</span>}
        />

        {/* the line for the current stage */}
        <div className="px-6 text-center">
          <p
            key={stage}
            className="text-serif text-2xl italic leading-snug text-plum anim-line-settle"
          >
            {SEED_LINES[stage]}
          </p>
        </div>

        {/* the growing thing */}
        <div className="relative mx-auto flex w-full max-w-md flex-1 items-end justify-center pb-10">
          <div className="relative flex h-full w-56 items-end justify-center">
            {/* warm halo that grows with the plant */}
            <span
              className="anim-growth-halo absolute bottom-[8%] left-1/2 h-52 w-52 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(226,201,153,0.5) 0%, rgba(124,154,95,0.22) 45%, transparent 70%)',
                opacity: growth * 0.85,
              }}
              aria-hidden="true"
            />

            {/* rising light motes (visible once it starts growing) */}
            {!reduced && growth > 0.12 && (
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                {MOTES.map((m, i) => (
                  <span
                    key={i}
                    className="anim-mote-rise absolute bottom-8 rounded-full bg-gold/70"
                    style={{
                      left: `${m.left}%`,
                      width: m.size,
                      height: m.size,
                      animationDelay: `${m.delay}s`,
                      animationDuration: `${m.duration}s`,
                      boxShadow: '0 0 8px rgba(226,201,153,0.8)',
                    }}
                  />
                ))}
              </div>
            )}

            {/* fireflies once it's fully grown */}
            {!reduced && stage >= 3 && (
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                {FIREFLIES.map((f, i) => (
                  <span
                    key={i}
                    className="anim-firefly absolute h-1.5 w-1.5 rounded-full bg-gold"
                    style={{
                      left: `${f.left}%`,
                      top: `${f.top}%`,
                      animationDelay: `${f.delay}s`,
                      boxShadow: '0 0 10px 2px rgba(226,201,153,0.55)',
                    }}
                  />
                ))}
              </div>
            )}

            {/* falling petals when the world is fully grown */}
            {!reduced && stage >= 4 && (
              <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                {PETALS.map((p, i) => (
                  <span
                    key={i}
                    className="anim-grow-petal absolute -top-2 text-base"
                    style={{
                      left: `${p.left}%`,
                      animationDelay: `${p.delay}s`,
                      animationDuration: `${p.duration}s`,
                    }}
                  >
                    {['🌸', '🌼', '🌷', '🌺'][i % 4]}
                  </span>
                ))}
              </div>
            )}

            {/* ground */}
            <span className="absolute bottom-0 left-1/2 h-2 w-64 -translate-x-1/2 rounded-full bg-bark/25" aria-hidden="true" />

            {/* ground ripple when the sprout first breaks through */}
            {!reduced && stage >= 1 && stage < 4 && (
              <span
                className="anim-ground-ripple absolute bottom-1 left-1/2 h-4 w-40 rounded-full border border-bark/30"
                style={{ animationDelay: '0.2s' }}
                aria-hidden="true"
              />
            )}

            {/* growing stem */}
            <span
              className="absolute bottom-2 left-1/2 w-1.5 -translate-x-1/2 rounded-full"
              style={{
                height: stemHeightPct,
                background: 'linear-gradient(180deg, #8fae6a, #4f6b3a)',
                transition: 'height 0.15s linear',
                opacity: sproutOpacity,
              }}
              aria-hidden="true"
            />

            {/* seed */}
            <span
              className={cn('absolute bottom-3 left-1/2 h-5 w-4 -translate-x-1/2 rounded-full', !reduced && 'anim-seed-rock')}
              style={{ background: '#8a6b45', opacity: seedOpacity }}
              aria-hidden="true"
            />

            {/* leaves at sprout (unfurl as it emerges) */}
            <span
              className={cn('absolute bottom-[24%] left-1/2 h-10 w-10 rounded-full', !reduced && stage >= 1 && 'anim-leaf-unfurl')}
              style={{
                transform: 'translateX(-50%)',
                background: 'radial-gradient(circle at 40% 40%, #a4c67d, #5f7d42)',
                boxShadow: '0 0 18px rgba(143,174,106,0.55)',
                opacity: sproutOpacity,
              }}
              aria-hidden="true"
            />

            {/* plant canopy, breathing + swaying */}
            <span
              className={cn('absolute bottom-[34%] left-1/2 h-16 w-16 rounded-full', !reduced && stage >= 2 && 'anim-canopy-sway')}
              style={{
                background: 'radial-gradient(circle at 40% 40%, #8fae6a, #445f30)',
                boxShadow: '0 0 26px rgba(124,154,95,0.45)',
                opacity: plantOpacity,
              }}
              aria-hidden="true"
            />

            {/* small unfurling leaves on the canopy */}
            <span
              className={cn('absolute bottom-[46%] left-[38%] h-6 w-6 rounded-full', !reduced && stage >= 2 && 'anim-leaf-unfurl')}
              style={{
                background: 'radial-gradient(circle at 40% 40%, #b0d08a, #6b8c4a)',
                animationDelay: '0.3s',
                opacity: plantOpacity,
              }}
              aria-hidden="true"
            />
            <span
              className={cn('absolute bottom-[44%] right-[34%] h-5 w-5 rounded-full', !reduced && stage >= 2 && 'anim-leaf-unfurl')}
              style={{
                background: 'radial-gradient(circle at 40% 40%, #b0d08a, #6b8c4a)',
                animationDelay: '0.55s',
                opacity: plantOpacity,
              }}
              aria-hidden="true"
            />

            {/* flowers */}
            <span
              className="absolute bottom-[38%] left-1/2 -translate-x-1/2 text-4xl"
              style={{ opacity: flowerOpacity, transition: 'opacity 0.6s ease' }}
              aria-hidden="true"
            >
              <span className="anim-sway inline-block">🌸</span>
              <span className="anim-sway absolute -left-9 -top-3 inline-block" style={{ animationDelay: '0.4s' }}>🌼</span>
              <span className="anim-sway absolute -right-8 top-2 inline-block" style={{ animationDelay: '0.8s' }}>🌷</span>
            </span>

            {/* tree, glowing softly at the very end */}
            <span
              className="absolute bottom-[30%] left-1/2 flex -translate-x-1/2 flex-col items-center"
              style={{ opacity: treeOpacity, transition: 'opacity 0.8s ease' }}
              aria-hidden="true"
            >
              <span
                className={cn('h-24 w-28 rounded-full', !reduced && stage >= 4 && 'anim-tree-glow')}
                style={{ background: 'radial-gradient(circle at 40% 35%, #9dbf74, #3d5628)' }}
              />
              <span className="h-8 w-2.5 rounded-b-full bg-bark" />
            </span>
          </div>
        </div>

        {reduced && (
          <p className="pb-[max(1.25rem,var(--safe-bottom))] text-center text-hand text-2xl text-plum-deep">
            Thank you for growing with me.
          </p>
        )}
      </div>
    </div>

    {!reduced && (
      <section className="relative flex min-h-dvh w-full flex-col items-center justify-center gap-6 overflow-hidden bg-plum-deep px-6 pb-[max(2rem,var(--safe-bottom))] pt-[max(2rem,var(--safe-top))]">
        {/* rising motes in the final sky */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          {MOTES_FINAL.map((m, i) => (
            <span
              key={i}
              className="anim-mote-rise absolute bottom-0 rounded-full bg-gold/50"
              style={{
                left: `${m.left}%`,
                width: m.size,
                height: m.size,
                animationDelay: `${m.delay}s`,
                animationDuration: `${m.duration}s`,
                boxShadow: '0 0 8px rgba(226,201,153,0.5)',
              }}
            />
          ))}
        </div>

        <span className="anim-breathe relative text-5xl" aria-hidden="true">🌳</span>
        <p className="relative max-w-xs text-center text-hand text-2xl leading-snug text-lavender-soft">
          Thank you for growing with me.
        </p>
        <p className="relative max-w-xs text-center text-serif text-base leading-relaxed text-cream/70">
          Everything in this little world grew because you showed up here.
        </p>
        <button
          type="button"
          onClick={onBack}
          className="soft-spring relative min-h-[48px] rounded-full border border-cream/25 px-6 py-3 text-sm font-medium text-cream"
        >
          Back to the world
        </button>
      </section>
    )}
    </>
  )
}
