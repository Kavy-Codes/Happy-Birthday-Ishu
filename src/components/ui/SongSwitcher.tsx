import { useCallback, useEffect, useState } from 'react'
import { Music2 } from 'lucide-react'
import { useAudio } from '@/hooks/useAudio'
import { soundEngine } from '@/lib/audio'
import type { MusicTrack } from '@/lib/audio'
import { cn } from '@/lib/utils'

const TRACK_ORDER: MusicTrack[] = ['love', 'golden', 'goodlooking']

const TRACK_LABEL: Record<MusicTrack, string> = {
  love: 'Love of Akıncı',
  golden: 'Golden Brown',
  goodlooking: 'Good Looking',
}

function initialTrack(): MusicTrack {
  const current = soundEngine.getCurrentTrack()
  if (current && current !== 'goodlooking') return current
  return 'love'
}

export function SongSwitcher({ className }: { className?: string }) {
  const { playLove, playGolden, playGoodLooking } = useAudio()
  const [track, setTrack] = useState<MusicTrack>(initialTrack)

  // Stay in sync with whatever the engine is actually playing, even when a
  // scene changes the music behind the switcher's back (e.g. FinalLetter).
  useEffect(() => {
    return soundEngine.subscribe(() => {
      const current = soundEngine.getCurrentTrack()
      if (current && current !== 'goodlooking') setTrack(current)
    })
  }, [])

  const cycle = useCallback(() => {
    const current = soundEngine.getCurrentTrack()
    const base = current && current !== 'goodlooking' ? current : track
    const index = TRACK_ORDER.indexOf(base)
    const next = TRACK_ORDER[(index + 1) % TRACK_ORDER.length]
    if (next === 'golden') playGolden()
    else if (next === 'goodlooking') playGoodLooking()
    else playLove()
    setTrack(next)
  }, [track, playGolden, playLove, playGoodLooking])

  return (
    <button
      type="button"
      onClick={cycle}
      aria-label={`Change song. Current: ${TRACK_LABEL[track]}`}
      title={`Now playing: ${TRACK_LABEL[track]}`}
      className={cn(
        'soft-spring inline-flex h-11 max-w-[11rem] items-center gap-2 rounded-full border border-bark/15 bg-cream/70 px-3.5 text-bark backdrop-blur-sm',
        className,
      )}
    >
      <Music2 className="h-4 w-4 shrink-0 text-lavender-deep" strokeWidth={1.6} />
      <span className="truncate text-xs text-bark-soft">{TRACK_LABEL[track]}</span>
    </button>
  )
}
