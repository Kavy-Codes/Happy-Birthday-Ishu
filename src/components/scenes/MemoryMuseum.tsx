import { useCallback, useRef, useState } from 'react'
import { Phone, Headphones, Image as ImageIcon, Calendar, BookOpen, RotateCw } from 'lucide-react'
import type { Memory, MemoryObjectType } from '@/types/memory'
import { memories } from '@/data/memories'
import { personalContent } from '@/data/siteContent'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { Modal } from '@/components/ui/Modal'
import { BackBar } from '@/components/ui/BackBar'
import { useToast } from '@/components/ui/Toast'

interface MemoryMuseumProps {
  onBack: () => void
}

const objectMeta: Record<MemoryObjectType, { icon: typeof Phone; label: string }> = {
  phone: { icon: Phone, label: 'a conversation' },
  headphones: { icon: Headphones, label: 'a song' },
  polaroid: { icon: ImageIcon, label: 'a photograph' },
  calendar: { icon: Calendar, label: 'a date' },
  book: { icon: BookOpen, label: 'a story' },
}

export function MemoryMuseum({ onBack }: MemoryMuseumProps) {
  const { play, playGoodLooking } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const [openId, setOpenId] = useState<string | null>(null)
  const [flipped, setFlipped] = useState(false)
  const trackRef = useRef<HTMLDivElement | null>(null)

  const openMemory = useCallback(
    (id: string) => {
      const memory = memories.find((m) => m.id === id)
      if (memory?.playTrack === 'goodlooking') {
        playGoodLooking()
      }
      play('paper')
      setFlipped(false)
      setOpenId(id)
    },
    [play, playGoodLooking],
  )

  const revealHidden = useCallback(() => {
    setFlipped(true)
    if (!has('secret-museum-hidden')) {
      discover('secret-museum-hidden')
      play('sparkle')
    }
  }, [has, discover, play])

  const touchPhoto = useCallback(() => {
    if (!has('secret-photo')) {
      discover('secret-photo')
      toast('Something was hiding behind that memory all along.')
      play('sparkle')
    }
  }, [has, discover, play, toast])

  const activeMemory = memories.find((m) => m.id === openId) ?? null

  return (
    <div className="flex min-h-dvh flex-col bg-cream">
      <BackBar
        onBack={onBack}
        title={personalContent.museumTitle}
        className="px-4"
        rightSlot={
          <span className="px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-bark-soft">
            {memories.length} moments kept
          </span>
        }
      />

      <p className="mx-auto mt-1 max-w-xs text-center text-hand text-xl text-bark-soft">
        {personalContent.museumIntro}
      </p>

      <div
        ref={trackRef}
        className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-8 pt-2"
        style={{ scrollPaddingInline: 'max(1.25rem, var(--safe-left))', scrollbarWidth: 'none' }}
      >
        <div className="w-[min(max(9vw,calc(50vw-165px)),59px)] shrink-0" aria-hidden="true" />
        {memories.map((memory) => (
          <MemoryCard
            key={memory.id}
            memory={memory}
            onOpen={() => openMemory(memory.id)}
          />
        ))}
        <div className="w-[min(max(9vw,calc(50vw-165px)),59px)] shrink-0" aria-hidden="true" />
      </div>

      <div className="flex-1" />

      <Modal
        open={activeMemory !== null}
        onClose={() => setOpenId(null)}
        title={activeMemory?.title ?? ''}
      >
        {activeMemory && (
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-lavender-deep">
              {activeMemory.date} · {objectMeta[activeMemory.type].label}
            </p>
            <p className="mt-3 text-serif text-[17px] leading-relaxed text-bark">
              {activeMemory.story}
            </p>

            {activeMemory.song && (
              <div className="mt-4 flex items-center gap-3 rounded-xl bg-lavender-soft/40 px-4 py-3">
                <Headphones className="h-5 w-5 text-lavender-deep" strokeWidth={1.6} />
                <div>
                  <p className="text-sm font-medium text-plum">{activeMemory.song.title}</p>
                  <p className="text-xs text-bark-soft">{activeMemory.song.artist}</p>
                </div>
              </div>
            )}

            {activeMemory.image && (
              <button
                type="button"
                onClick={touchPhoto}
                aria-label="Touch the photograph"
                className="mt-4 block w-full overflow-hidden rounded-xl bg-bark/5 shadow-soft"
              >
                <img
                  src={activeMemory.image}
                  alt={activeMemory.imageAlt ?? 'A memory'}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto block max-h-[55vh] w-full object-contain"
                />
              </button>
            )}

            {activeMemory.hiddenNote && (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={revealHidden}
                  className="soft-spring flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-bark/15 px-4 py-2 text-sm text-bark"
                >
                  <RotateCw className="h-4 w-4" strokeWidth={1.6} />
                  {flipped ? 'Turn it back' : 'Turn the polaroid over'}
                </button>
                {flipped && (
                  <p className="mt-3 rounded-xl bg-blush-soft/50 px-4 py-3 text-hand text-lg text-plum anim-fade-in">
                    {activeMemory.hiddenNote}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  )
}

function MemoryCard({ memory, onOpen }: { memory: Memory; onOpen: () => void }) {
  const Icon = objectMeta[memory.type].icon
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Open memory: ${memory.title}`}
      className="soft-spring press-card w-[82vw] max-w-[330px] shrink-0 snap-center rounded-3xl border border-bark/10 bg-cream-paper p-5 text-left shadow-paper"
    >
      <div className="flex items-center justify-between">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-blush-soft text-plum">
          <Icon className="h-5 w-5" strokeWidth={1.6} />
        </span>
        <span className="text-xs uppercase tracking-[0.18em] text-lavender-deep">
          {memory.date}
        </span>
      </div>
      <h3 className="mt-4 text-serif text-xl font-medium leading-snug text-plum">
        {memory.title}
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-bark-soft">
        {memory.story}
      </p>
      <p className="mt-3 text-xs text-bark-soft/70">tap to open</p>
    </button>
  )
}
