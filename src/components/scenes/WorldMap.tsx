import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Lock, Moon, Star, Flower2, ChevronLeft, ChevronRight } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { SaveState } from '@/lib/storage'
import { hubScenes, FINAL_SCENE, GARDEN_SCENE } from '@/app/routes'
import type { Route } from '@/app/routes'
import { stars } from '@/data/stars'
import { letters } from '@/data/letters'
import { secrets as allSecrets } from '@/data/secrets'
import { personalContent } from '@/data/siteContent'
import { SoundToggle } from '@/components/ui/SoundToggle'
import { SongSwitcher } from '@/components/ui/SongSwitcher'
import { Modal } from '@/components/ui/Modal'
import { useSecrets } from '@/hooks/useSecrets'
import { useSave } from '@/app/providers'
import { useToast } from '@/components/ui/Toast'
import { useAudio } from '@/hooks/useAudio'
import { BirthdayGarland } from '@/components/effects/BirthdayGarland'
import { BirthdayConfetti } from '@/components/effects/BirthdayConfetti'
import { cn } from '@/lib/utils'

// Remember which card was open so the hub comes back to it after a scene.
let lastOpenCardKey: string | null = null

interface WorldMapProps {
  state: SaveState
  onNavigate: (route: Route) => void
  finalUnlocked: boolean
}

export function WorldMap({ state, onNavigate, finalUnlocked }: WorldMapProps) {
  const { count: secretCount, total, has, discover } = useSecrets()
  const { setWifeMode } = useSave()
  const { toast } = useToast()
  const { play } = useAudio()
  const progressTaps = useRef(0)
  const welcomeShown = useRef(false)
  const goodnightShown = useRef(false)
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  const [showAchievements, setShowAchievements] = useState(false)
  const swipeRef = useRef<{ x: number; y: number } | null>(null)
  const justSwipedRef = useRef(false)

  const hasProgress =
    state.stars.length > 0 ||
    state.lettersOpened.length > 0 ||
    state.secrets.length > 0 ||
    state.quizCompleted ||
    state.distanceVisited

  useEffect(() => {
    if (hasProgress && !welcomeShown.current) {
      welcomeShown.current = true
      toast(personalContent.welcomeBack)
      if (!has('secret-welcome-back')) {
        discover('secret-welcome-back')
        play('chime')
      }
    }
  }, [hasProgress, toast, play, has, discover])

  useEffect(() => {
    const hour = new Date().getHours()
    if ((hour >= 21 || hour < 5) && !goodnightShown.current) {
      goodnightShown.current = true
      toast(personalContent.goodnightLine)
      if (!has('secret-goodnight')) {
        discover('secret-goodnight')
      }
    }
  }, [toast, has, discover])

  useEffect(() => {
    if (secretCount === total && total > 0 && !has('secret-all')) {
      discover('secret-all')
      toast(personalContent.allSecretsFound)
      play('chime')
    }
  }, [secretCount, total, has, discover, toast, play])

  const handleProgressTap = useCallback(() => {
    progressTaps.current += 1
    if (progressTaps.current >= 3 && !has('secret-progress')) {
      discover('secret-progress')
      toast('You found the quiet counter\u2019s secret.')
      play('sparkle')
    }
    setShowAchievements(true)
  }, [discover, has, toast, play])

  const footerStarTaps = useRef(0)

  const handleFooterStar = useCallback(() => {
    footerStarTaps.current += 1
    play('paper')
    if (footerStarTaps.current === 1 && !has('secret-footer-star')) {
      discover('secret-footer-star')
      toast('You found the littlest star in the whole world.')
      play('sparkle')
    }
    if (footerStarTaps.current >= 5 && !has('secret-repeat')) {
      discover('secret-repeat')
      toast('You tapped it again. And again. I knew you would.')
      play('sparkle')
    }
  }, [discover, has, toast, play])

  const handleTitleTap = useCallback(() => {
    if (!has('secret-page-title')) {
      discover('secret-page-title')
      toast('You read the title. That\u2019s one of the best things about you.')
      play('sparkle')
    }
  }, [discover, has, toast, play])

  const heartHoldRef = useRef<number | null>(null)
  const heartHeldRef = useRef(false)

  const startHeartHold = useCallback(() => {
    if (heartHeldRef.current) return
    heartHoldRef.current = window.setTimeout(() => {
      heartHeldRef.current = true
      if (!has('secret-hold-heart')) {
        discover('secret-hold-heart')
        toast('You held still. The heart remembers being held.')
        play('chime')
      }
    }, 900)
  }, [has, discover, toast, play])

  const cancelHeartHold = useCallback(() => {
    if (heartHoldRef.current !== null) {
      window.clearTimeout(heartHoldRef.current)
      heartHoldRef.current = null
    }
  }, [])

  const handleWifeMode = useCallback(() => {
    if (state.wifeMode) return
    setWifeMode()
    discover('secret-wife-mode')
    toast('Wife mode activated. Your husband is now legally required to be extra obsessed.')
    play('chime')
  }, [state.wifeMode, setWifeMode, discover, toast, play])

  interface DeckEntry {
    key: string
    title: string
    blurb: string
    icon: LucideIcon
    iconClassName: string
    cardClassName?: string
    progress: string | null
    locked?: boolean
    action: () => void
  }

  const deck = useMemo<DeckEntry[]>(() => {
    const entries: DeckEntry[] = hubScenes.map((scene) => ({
      key: scene.route,
      title: scene.title,
      blurb: scene.blurb,
      icon: scene.icon,
      iconClassName: accentMap[scene.accent],
      progress: getSceneProgress(scene.route, state),
      action: () => onNavigate(scene.route),
    }))

    entries.push({
      key: 'garden',
      title: GARDEN_SCENE.title,
      blurb: GARDEN_SCENE.blurb,
      icon: Flower2,
      iconClassName: 'bg-gradient-to-br from-gold-soft to-gold text-plum-deep',
      cardClassName: 'bg-gradient-to-r from-lavender-soft/40 to-gold-soft/40 border-gold/30',
      progress: `${gardenFlowerCount(state)} flowers`,
      action: () => onNavigate(GARDEN_SCENE.route),
    })

    entries.push({
      key: 'final',
      title: finalUnlocked ? FINAL_SCENE.title : personalContent.finalLocked,
      blurb: finalUnlocked ? 'It\u2019s open. Take your time.' : unlockHint(state),
      icon: FINAL_SCENE.icon,
      iconClassName: finalUnlocked
        ? 'bg-gradient-to-br from-gold-soft to-gold text-plum-deep'
        : 'bg-bark/10 text-bark/50',
      cardClassName: finalUnlocked
        ? 'bg-gradient-to-r from-blush-soft/70 to-gold-soft/60 border-gold/50'
        : 'bg-bark/5 border-bark/10',
      progress: null,
      locked: !finalUnlocked,
      action: () => finalUnlocked && onNavigate('final'),
    })

    if (secretCount >= 8 && !state.wifeMode) {
      entries.push({
        key: 'wife',
        title: 'Something is glowing\u2026',
        blurb: 'Tap to find out what happens when you know me well.',
        icon: Moon,
        iconClassName: 'bg-blush-soft text-plum',
        cardClassName: 'border-dashed border-blush-dust/60 bg-blush-soft/40',
        progress: null,
        action: handleWifeMode,
      })
    }

    return entries
  }, [state, onNavigate, finalUnlocked, secretCount, handleWifeMode])

  useEffect(() => {
    setActive((a) => Math.min(a, Math.max(0, deck.length - 1)))
  }, [deck.length])

  // Come back to the card that was open before leaving for a scene.
  useEffect(() => {
    if (lastOpenCardKey) {
      const savedIndex = deck.findIndex((d) => d.key === lastOpenCardKey)
      if (savedIndex >= 0) {
        setActive(savedIndex)
        return
      }
    }
    setActive((a) => Math.min(a, Math.max(0, deck.length - 1)))
    // only run when the deck (re)appears, not on every active change
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck])

  const go = useCallback(
    (dir: 'prev' | 'next') => {
      setDirection(dir)
      setActive((a) => (dir === 'next' ? (a + 1) % deck.length : (a - 1 + deck.length) % deck.length))
      play('paper')
    },
    [deck.length, play],
  )

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    swipeRef.current = { x: e.clientX, y: e.clientY }
  }, [])

  const onPointerUp = useCallback(
    (e: React.PointerEvent) => {
      const start = swipeRef.current
      swipeRef.current = null
      if (!start) return
      const dx = e.clientX - start.x
      const dy = e.clientY - start.y
      if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        justSwipedRef.current = true
        go(dx < 0 ? 'next' : 'prev')
        window.setTimeout(() => {
          justSwipedRef.current = false
        }, 120)
      }
    },
    [go],
  )

  const entry = deck[Math.min(active, Math.max(0, deck.length - 1))]

  const secretProgress = state.secrets.length / total

  return (
    <div className="scene-shell relative justify-start overflow-y-auto bg-cream">
      <div className="pointer-events-none absolute inset-x-0 top-1/2 flex justify-center overflow-hidden" aria-hidden="true">
        <span className="text-hand select-none text-[clamp(5.5rem,30vw,9rem)] leading-none text-bark/[0.04]">
          {personalContent.wifeName}
        </span>
      </div>

      {/* ambient dust */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {HUB_DUST.map((d, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-lavender-deep/25"
            style={{
              left: d.left,
              top: d.top,
              width: d.size,
              height: d.size,
              animationDelay: `${d.delay}s`,
              animationDuration: `${d.duration}s`,
            }}
          >
            <span className="anim-twinkle absolute inset-0 rounded-full" />
          </span>
        ))}
        <span
          className="anim-float-slow absolute text-2xl text-blush-dust/40"
          style={{ left: '8%', top: '18%' }}
        >
          ♡
        </span>
        <span
          className="anim-sway absolute text-xl text-gold/40"
          style={{ left: '84%', top: '30%' }}
        >
          ✦
        </span>
      </div>

      {/* birthday confetti, slow and gentle */}
      <BirthdayConfetti count={12} className="opacity-60" />

      <header className="relative z-10 w-full max-w-md pt-[max(1.25rem,var(--safe-top))] text-center">
        <p className="text-xs uppercase tracking-[0.32em] text-lavender-deep/80">
          happy birthday, ishu
        </p>
        <h1
          onClick={handleTitleTap}
          className="mt-3 text-serif text-3xl font-semibold text-plum"
        >
          Happy Birthday.{' '}
          <span
            role="button"
            tabIndex={0}
            aria-label="Hold the heart"
            onPointerDown={startHeartHold}
            onPointerUp={cancelHeartHold}
            onPointerLeave={cancelHeartHold}
            onPointerCancel={cancelHeartHold}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') startHeartHold()
            }}
            onKeyUp={cancelHeartHold}
            className="anim-heart-beat inline-block cursor-pointer text-blush-dust"
          >
            ♡
          </span>
        </h1>
        <p className="mx-auto mt-2 max-w-xs text-hand text-xl text-bark-soft">
          {personalContent.hubBirthdayLine}
        </p>
        <BirthdayGarland className="mt-4" />

        <button
          type="button"
          onClick={handleProgressTap}
          className="soft-spring mx-auto mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-bark/15 bg-cream-paper px-4 py-2 text-sm text-bark"
        >
          <Star className="anim-twinkle h-4 w-4 fill-gold/30 text-gold" strokeWidth={1.8} />
          {secretCount} secrets found
          <span className="text-bark/40">·</span>
          <span className="text-bark/50">{Math.round(secretProgress * 100)}% of this world</span>
        </button>
      </header>

      <div className="relative z-10 flex w-full max-w-md flex-1 flex-col justify-center gap-5 pb-2 pt-6">
        {/* the one card, shown at a time */}
        <div
          key={entry.key}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (swipeRef.current = null)}
          className={cn(
            'anim-slide-right',
            direction === 'prev' && 'anim-slide-left',
          )}
          style={{ touchAction: 'pan-y' }}
        >
          <button
            type="button"
            onClick={() => {
              if (justSwipedRef.current) return
              lastOpenCardKey = entry.key
              entry.action()
            }}
            aria-label={`Go to: ${entry.title}`}
            className={cn(
              'soft-spring press-card relative flex min-h-[15rem] w-full flex-col items-center justify-center gap-4 rounded-3xl border px-6 py-8 text-center shadow-paper',
              entry.cardClassName ?? 'border-bark/10 bg-cream-paper',
            )}
          >
            <span
              className={cn(
                'flex h-16 w-16 items-center justify-center rounded-2xl',
                entry.iconClassName,
              )}
            >
              {entry.key === 'final' && entry.locked ? (
                <Lock className="h-6 w-6" strokeWidth={1.6} />
              ) : (
                <entry.icon className="anim-heart-beat h-7 w-7" strokeWidth={1.6} />
              )}
            </span>
            <span className="min-w-0">
              <span
                className={cn(
                  'block font-serif text-2xl font-medium leading-snug',
                  entry.locked ? 'text-bark/60' : 'text-plum',
                )}
              >
                {entry.title}
              </span>
              <span className="mx-auto mt-2 block max-w-xs text-sm leading-relaxed text-bark-soft">
                {entry.blurb}
              </span>
            </span>
            {entry.progress && (
              <span className="rounded-full border border-bark/10 bg-cream-paper px-3 py-1 text-xs text-bark-soft">
                {entry.progress}
              </span>
            )}
            {entry.locked && (
              <span className="rounded-full border border-bark/10 bg-bark/5 px-3 py-1 text-xs text-bark-soft">
                locked
              </span>
            )}
          </button>
        </div>

        {/* prev / next controls */}
        <div className="flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => go('prev')}
            aria-label="Previous place"
            className="soft-spring flex h-12 w-12 items-center justify-center rounded-full border border-bark/15 bg-cream-paper text-bark shadow-paper"
          >
            <ChevronLeft className="h-6 w-6" strokeWidth={1.8} />
          </button>
          <span className="min-w-[4.5rem] text-center text-sm tracking-[0.18em] text-bark-soft">
            {active + 1} / {deck.length}
          </span>
          <button
            type="button"
            onClick={() => go('next')}
            aria-label="Next place"
            className="soft-spring flex h-12 w-12 items-center justify-center rounded-full border border-bark/15 bg-cream-paper text-bark shadow-paper"
          >
            <ChevronRight className="h-6 w-6" strokeWidth={1.8} />
          </button>
        </div>

        {/* progress dots */}
        <div className="flex items-center justify-center gap-1.5" aria-hidden="true">
          {deck.map((d, i) => (
            <span
              key={d.key}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                i === active ? 'w-5 bg-lavender-deep' : 'w-1.5 bg-bark/20',
              )}
            />
          ))}
        </div>
      </div>

      <footer className="relative z-10 w-full max-w-md pb-[max(1.25rem,var(--safe-bottom))] pt-4">
        <div className="flex items-center justify-center gap-4">
          <SoundToggle />
          <SongSwitcher />
          <button
            type="button"
            onClick={handleFooterStar}
            aria-label="A tiny star"
            className="soft-spring flex h-11 w-11 items-center justify-center rounded-full text-gold"
          >
            <span className="anim-twinkle inline-block h-3 w-3">
              <StarGlyph />
            </span>
          </button>
        </div>
        <p className="mt-4 text-center text-xs text-bark-soft/70">
          made by {personalContent.husbandName}, for {personalContent.wifeName}
        </p>
      </footer>

      {/* achievements modal */}
      <Modal
        open={showAchievements}
        onClose={() => setShowAchievements(false)}
        title={`Achievements · ${secretCount}/${total}`}
      >
        <div className="space-y-2.5">
          {allSecrets.map((s) => {
            const found = has(s.id)
            return (
              <div
                key={s.id}
                className={cn(
                  'rounded-2xl border px-4 py-3 transition-colors',
                  found
                    ? 'border-gold/30 bg-gold-soft/40'
                    : 'border-bark/10 bg-cream-paper',
                )}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm',
                      found ? 'bg-gold text-plum-deep' : 'bg-bark/10 text-bark/40',
                    )}
                  >
                    {found ? '✓' : '·'}
                  </span>
                  <div className="min-w-0">
                    <p
                      className={cn(
                        'truncate text-sm font-medium',
                        found ? 'text-plum' : 'text-bark/50',
                      )}
                    >
                      {s.title}
                    </p>
                    <p
                      className={cn(
                        'mt-0.5 line-clamp-2 text-xs leading-relaxed',
                        found ? 'text-bark-soft' : 'text-bark/40',
                      )}
                    >
                      {found ? s.reward : 'Keep exploring this little world…'}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </Modal>
    </div>
  )
}

const HUB_DUST = Array.from({ length: 9 }, (_, i) => ({
  left: `${(i * 37 + 11) % 92}%`,
  top: `${(i * 29 + 8) % 88}%`,
  size: 2 + (i % 3),
  delay: (i % 5) * 0.7,
  duration: 3 + (i % 4),
}))

function StarGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 3l2.7 5.9 6.3.8-4.6 4.4 1.2 6.3L12 17.6 6.4 20.4l1.2-6.3L3 9.7l6.3-.8z" />
    </svg>
  )
}

const accentMap: Record<string, string> = {
  blush: 'bg-gradient-to-br from-blush-soft via-blush-soft to-blush text-plum',
  lavender: 'bg-gradient-to-br from-lavender-soft via-lavender-soft to-lavender text-plum-deep',
  gold: 'bg-gradient-to-br from-gold-soft via-gold-soft to-gold text-plum-deep',
  plum: 'bg-gradient-to-br from-plum to-plum-deep text-cream',
}

function gardenFlowerCount(state: SaveState): number {
  return (
    state.lettersOpened.length +
    state.noticesRead.length +
    Math.floor(state.secrets.length / 2) +
    Math.floor(state.stars.length / 3)
  )
}

function getSceneProgress(route: Route, state: SaveState): string | null {
  switch (route) {
    case 'stars':
      return `${state.stars.length}/${stars.length}`
    case 'letters':
      return `${state.lettersOpened.length}/${letters.length}`
    case 'museum':
      return null
    case 'quiz':
      return state.quizCompleted ? 'done' : null
    case 'distance':
      return state.distanceVisited ? 'seen' : null
    default:
      return null
  }
}

function unlockHint(state: SaveState): string {
  const needStars = Math.max(0, Math.ceil(stars.length * 0.6) - state.stars.length)
  const needLetters = Math.max(0, 3 - state.lettersOpened.length)
  const quiz = state.quizCompleted ? '' : '· the quiz'
  return [
    needStars > 0 ? `${needStars} more stars` : '',
    needLetters > 0 ? `${needLetters} more letters` : '',
    quiz,
  ]
    .filter(Boolean)
    .join(' · ')
}
