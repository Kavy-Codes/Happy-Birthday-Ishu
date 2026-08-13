import { useCallback, useMemo, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { quizQuestions } from '@/data/quiz'
import { personalContent } from '@/data/siteContent'
import { useSave } from '@/app/providers'
import { useAudio } from '@/hooks/useAudio'
import { useSecrets } from '@/hooks/useSecrets'
import { SoftButton } from '@/components/ui/SoftButton'
import { BackBar } from '@/components/ui/BackBar'
import { cn } from '@/lib/utils'

interface WifeQuizProps {
  onBack: () => void
  reduced: boolean
}

type Feedback = { kind: 'correct' | 'wrong'; text: string } | null

export function WifeQuiz({ onBack, reduced }: WifeQuizProps) {
  const { setQuizDone } = useSave()
  const { play } = useAudio()
  const { discover } = useSecrets()

  const [index, setIndex] = useState(0)
  const [locked, setLocked] = useState(false)
  const [firstTry, setFirstTry] = useState(true)
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [done, setDone] = useState(false)
  const perfectRef = useRef(true)
  const celebrated = useRef(false)

  const question = quizQuestions[index]
  const total = quizQuestions.length

  const progress = useMemo(() => {
    if (done) return total
    return index + (locked ? 1 : 0)
  }, [index, locked, done, total])

  const answer = useCallback(
    (optionIndex: number) => {
      if (locked || done) return
      const isCorrect = optionIndex === question.correctIndex
      if (isCorrect) {
        play('chime')
        setFeedback({
          kind: 'correct',
          text: `${personalContent.quizCorrect} ${index + 1 === total ? 'One more thing\u2026' : ''}`,
        })
        setLocked(true)
      } else {
        play('paper')
        perfectRef.current = false
        setFeedback({ kind: 'wrong', text: personalContent.quizWrong })
        setFirstTry(false)
      }
    },
    [locked, done, question, index, total, play],
  )

  const next = useCallback(() => {
    if (index + 1 < total) {
      setIndex((i) => i + 1)
      setLocked(false)
      setFeedback(null)
      setFirstTry(true)
    } else {
      setQuizDone(perfectRef.current)
      setDone(true)
      if (perfectRef.current) {
        discover('secret-quiz-perfect')
      }
      if (!reduced) {
        celebrate()
      }
    }
  }, [index, total, setQuizDone, discover, reduced])

  const celebrate = () => {
    if (celebrated.current) return
    celebrated.current = true
    const colors = ['#e7b8b0', '#b6a6c9', '#c9a96a', '#f0d0ca', '#e2c999']
    confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 }, colors, disableForReducedMotion: true })
    window.setTimeout(() => {
      confetti({ particleCount: 40, angle: 60, spread: 55, origin: { x: 0 }, colors, disableForReducedMotion: true })
    }, 250)
    window.setTimeout(() => {
      confetti({ particleCount: 40, angle: 120, spread: 55, origin: { x: 1 }, colors, disableForReducedMotion: true })
    }, 500)
  }

  if (done) {
    return (
      <div className="scene-shell bg-cream">
        <div className="w-full max-w-md text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-lavender-deep">
            exam complete
          </p>
          <h1 className="mt-4 text-serif text-3xl font-semibold text-plum">
            {personalContent.quizDone}
          </h1>
          {perfectRef.current && (
            <p className="mt-3 text-hand text-2xl text-gold">
              {personalContent.quizPerfectNote}
            </p>
          )}
          <div className="mx-auto mt-6 flex max-w-[220px] items-center justify-center gap-3 rounded-2xl border border-gold/40 bg-gold-soft/40 px-5 py-4">
            <span className="text-3xl">💍</span>
            <span className="text-hand text-2xl text-plum">Certified Wife</span>
          </div>
          <SoftButton variant="cream" size="lg" onClick={onBack} className="mt-8">
            Back to the world
          </SoftButton>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-dvh flex-col bg-cream">
      <BackBar onBack={onBack} title={personalContent.quizTitle} className="px-4" />

      <p className="mx-auto mt-2 max-w-xs text-center text-hand text-xl text-bark-soft">
        {personalContent.quizIntro}
      </p>

      <div className="mx-auto w-full max-w-md flex-1 px-5">
        {/* progress */}
        <div className="mt-2 flex items-center justify-between text-xs text-bark-soft">
          <span>
            {Math.min(progress, total)} / {total}
          </span>
          <span>question {index + 1}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-bark/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blush-dust to-lavender-deep transition-[width] duration-500 ease-out"
            style={{ width: `${(progress / total) * 100}%` }}
          />
        </div>

        <h2 className="mt-8 text-serif text-2xl font-medium leading-snug text-plum">
          {question.question}
        </h2>

        <div className="mt-6 space-y-3">
          {question.options.map((option, i) => {
            const isCorrectOption = i === question.correctIndex
            const revealed = locked && isCorrectOption
            return (
              <button
                key={i}
                type="button"
                onClick={() => answer(i)}
                disabled={locked}
                className={cn(
                  'soft-spring w-full rounded-2xl border px-5 py-4 text-left text-[15px] leading-snug',
                  revealed
                    ? 'border-gold/60 bg-gold-soft/50 text-plum-deep'
                    : locked
                      ? 'border-bark/10 bg-bark/5 text-bark/40'
                      : 'border-bark/15 bg-cream-paper text-bark shadow-paper',
                )}
              >
                {option}
              </button>
            )
          })}
        </div>

        {feedback && (
          <div
            className={cn(
              'mt-5 flex items-center gap-2 rounded-2xl px-4 py-3 text-sm anim-fade-in',
              feedback.kind === 'correct' ? 'bg-gold-soft/40 text-plum-deep' : 'bg-blush-soft/50 text-plum',
            )}
            role="status"
          >
            {feedback.text}
          </div>
        )}

        <div className="mt-8 pb-[max(1.5rem,var(--safe-bottom))]">
          {locked ? (
            <SoftButton variant="primary" size="lg" onClick={next} className="w-full">
              {index + 1 < total ? 'Next question' : 'See my result'}
            </SoftButton>
          ) : (
            !firstTry && (
              <p className="text-center text-xs text-bark-soft/70">
                take another breath, then choose again
              </p>
            )
          )}
        </div>
      </div>
    </div>
  )
}
