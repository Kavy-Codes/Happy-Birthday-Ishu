import { useEffect, useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { notices } from '@/data/notices'
import { personalContent } from '@/data/siteContent'
import { useSave } from '@/app/providers'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { useToast } from '@/components/ui/Toast'
import { BackBar } from '@/components/ui/BackBar'
import { cn } from '@/lib/utils'

interface NotebookSceneProps {
  onBack: () => void
}

const FLOWERS = ['\u{1F33C}', '\u{1F33B}', '\u{1F338}', '\u{1F33A}']

export function NotebookScene({ onBack }: NotebookSceneProps) {
  const { noticesReadCount, hasReadNotice, markNoticeRead } = useSave()
  const { play } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const [page, setPage] = useState(0)

  const notice = notices[page]

  useEffect(() => {
    if (!hasReadNotice(notice.id)) {
      markNoticeRead(notice.id)
      play('paper')
      if (noticesReadCount + 1 === notices.length && !has('secret-notebook')) {
        discover('secret-notebook')
        toast('You read what I notice about you. I notice a lot more.')
      }
    }
  }, [page, notice.id, hasReadNotice, markNoticeRead, noticesReadCount, has, discover, toast, play])

  const allRead = noticesReadCount === notices.length
  const progress = useMemo(
    () => `key-${page}-${Math.min(noticesReadCount + 1, notices.length)}`,
    [page, noticesReadCount],
  )

  return (
    <div className="scene-shell justify-start bg-cream">
      <BackBar
        onBack={onBack}
        title={personalContent.noticesTitle}
        className="w-full max-w-md"
        rightSlot={
          <span className="px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-bark-soft">
            {Math.min(noticesReadCount + 1, notices.length)} / {notices.length}
          </span>
        }
      />

      <p className="mb-6 mt-2 max-w-xs text-center text-hand text-2xl text-bark-soft">
        {personalContent.noticesIntro}
      </p>

      {/* flowers that grow in the corner */}
      <div className="relative flex w-full max-w-md flex-1 flex-col">
        <div
          className="pointer-events-none absolute -right-1 top-0 flex max-w-[70px] flex-wrap justify-end gap-0.5"
          aria-hidden="true"
        >
          {Array.from({ length: Math.min(noticesReadCount, 8) }).map((_, i) => (
            <span
              key={i}
              className="anim-sway inline-block text-2xl"
              style={{ animationDelay: `${i * 0.35}s`, transformOrigin: 'bottom center' }}
            >
              {FLOWERS[i % FLOWERS.length]}
            </span>
          ))}
        </div>

        {/* the notebook */}
        <div className="paper-surface relative flex flex-1 flex-col rounded-2xl px-6 py-8">
          <span className="pointer-events-none absolute right-4 top-0 h-full w-px bg-blush-dust/20" aria-hidden="true" />
          <div key={progress} className="flex-1 anim-page-turn">
            <p className="text-[20px] leading-relaxed text-bark">“{notice.text}”</p>
          </div>

          {/* page dots */}
          <div className="mt-6 flex items-center justify-center gap-1.5">
            {notices.map((_, i) => (
              <span
                key={i}
                className={cn(
                  'h-1.5 w-1.5 rounded-full transition-colors',
                  i === page ? 'bg-plum' : 'bg-bark/15',
                )}
                aria-hidden="true"
              />
            ))}
          </div>

          <div className="mt-6 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              disabled={page === 0}
              aria-label="Previous page"
              className="soft-spring inline-flex h-11 w-11 items-center justify-center rounded-full border border-bark/15 bg-cream text-bark disabled:opacity-30"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.6} />
            </button>

            {page === notices.length - 1 ? (
              <p className="text-hand text-lg text-plum">{personalContent.noticesDone}</p>
            ) : (
              <p className="text-xs uppercase tracking-[0.2em] text-bark-soft">
                page {page + 1} of {notices.length}
              </p>
            )}

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(notices.length - 1, p + 1))}
              disabled={page === notices.length - 1}
              aria-label="Next page"
              className="soft-spring inline-flex h-11 w-11 items-center justify-center rounded-full border border-bark/15 bg-cream text-bark disabled:opacity-30"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-bark-soft/70">
          {allRead ? 'every page, read. thank you for letting me notice you.' : 'a flower grows for every page you read'}
        </p>
      </div>
    </div>
  )
}
