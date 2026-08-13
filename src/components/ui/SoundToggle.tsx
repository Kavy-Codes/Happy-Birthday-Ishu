import { Volume2, VolumeX } from 'lucide-react'
import { useAudio } from '@/hooks/useAudio'
import { cn } from '@/lib/utils'

export function SoundToggle({ className }: { className?: string }) {
  const { muted, toggleMute } = useAudio()

  return (
    <button
      type="button"
      onClick={toggleMute}
      aria-label={muted ? 'Turn sound on' : 'Turn sound off'}
      className={cn(
        'soft-spring inline-flex h-11 w-11 items-center justify-center rounded-full border border-bark/15 bg-cream/70 text-bark backdrop-blur-sm',
        className,
      )}
    >
      {muted ? (
        <VolumeX className="h-5 w-5" strokeWidth={1.6} />
      ) : (
        <Volume2 className="h-5 w-5" strokeWidth={1.6} />
      )}
    </button>
  )
}
