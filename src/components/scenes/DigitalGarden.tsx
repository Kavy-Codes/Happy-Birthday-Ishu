import { useEffect, useState } from 'react'
import { Flower2, Bird, TreeDeciduous, Heart } from 'lucide-react'
import { personalContent } from '@/data/siteContent'
import { useSave } from '@/app/providers'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { useToast } from '@/components/ui/Toast'
import { BackBar } from '@/components/ui/BackBar'

interface DigitalGardenProps {
  onBack: () => void
}

const FLOWER_GLYPHS = ['🌼', '🌷', '🌸', '🌺', '🌻']

export function DigitalGarden({ onBack }: DigitalGardenProps) {
  const { state } = useSave()
  const { play } = useAudio()
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const [bloomed, setBloomed] = useState(false)

  const flowers =
    state.lettersOpened.length +
    state.noticesRead.length +
    Math.floor(state.secrets.length / 2) +
    Math.floor(state.stars.length / 3)
  const butterflies = (state.quizCompleted ? 1 : 0) + (state.quizPerfect ? 1 : 0)
  const hasTree = state.journeyCompleted

  useEffect(() => {
    if (hasTree && !bloomed) {
      setBloomed(true)
      play('chime')
      if (!has('secret-garden')) {
        discover('secret-garden')
        toast('This garden grew because you explored the little world I made for you.')
      }
    }
  }, [hasTree, bloomed, play, has, discover, toast])

  return (
    <div className="scene-shell justify-start overflow-hidden bg-gradient-to-b from-gold-soft/40 via-blush-soft/40 to-cream">
      <BackBar
        onBack={onBack}
        title={personalContent.gardenTitle}
        className="w-full max-w-md"
        rightSlot={
          <span className="px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-bark-soft">
            {flowers} flowers
          </span>
        }
      />

      <p className="mb-6 mt-2 max-w-xs text-center text-hand text-xl text-bark-soft">
        {hasTree ? personalContent.gardenCompleteLine : personalContent.gardenIntro}
      </p>

      <div className="relative flex w-full max-w-md flex-1 flex-col">
        {/* the field */}
        <div className="relative flex-1 overflow-hidden rounded-3xl border border-bark/10 bg-cream-paper px-4 pt-8">
          {/* flowers */}
          <div className="grid grid-cols-5 gap-3">
            {Array.from({ length: Math.max(flowers, 1) }).map((_, i) => (
              <span
                key={i}
                className="anim-sway inline-block text-2xl"
                style={{
                  animationDelay: `${(i % 7) * 0.3}s`,
                  transformOrigin: 'bottom center',
                  opacity: flowers === 0 ? 0.35 : 1,
                }}
                aria-hidden="true"
              >
                {FLOWER_GLYPHS[i % FLOWER_GLYPHS.length]}
              </span>
            ))}
          </div>

          {/* butterflies */}
          {Array.from({ length: butterflies }).map((_, i) => (
            <span
              key={`butterfly-${i}`}
              className="absolute text-3xl anim-float-slow"
              style={{ left: `${15 + i * 30}%`, top: `${20 + i * 18}%`, animationDelay: `${i * 1.2}s` }}
              aria-hidden="true"
            >
              🦋
            </span>
          ))}

          {/* the tree */}
          {hasTree && (
            <div className="absolute bottom-2 right-4 flex flex-col items-center anim-breathe">
              <TreeDeciduous className="h-24 w-24 text-plum" strokeWidth={1.2} />
              <span className="mt-1 text-[10px] uppercase tracking-[0.2em] text-bark-soft">we grew this</span>
            </div>
          )}

          {/* the seed of it all */}
          <div className="absolute bottom-3 left-4 flex flex-col items-center">
            <Heart className="h-5 w-5 text-blush-dust anim-heart-beat" strokeWidth={1.6} />
          </div>
        </div>

        {/* messages */}
        <div className="mt-5 text-center">
          {hasTree ? (
            <>
              <p className="text-hand text-2xl leading-snug text-plum anim-fade-in">
                {personalContent.gardenEndLine}
              </p>
              <div className="mt-4 flex items-center justify-center gap-2">
                <Flower2 className="h-4 w-4 text-gold" strokeWidth={1.6} />
                <p className="text-xs uppercase tracking-[0.2em] text-bark-soft">grown with love, from across the distance</p>
                <Bird className="h-4 w-4 text-lavender-deep" strokeWidth={1.6} />
              </div>
            </>
          ) : (
            <p className="text-hand text-xl text-bark-soft">{personalContent.gardenSoon}</p>
          )}
        </div>
      </div>
    </div>
  )
}
