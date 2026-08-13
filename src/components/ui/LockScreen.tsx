import { forwardRef, useCallback, useMemo, useRef, useState } from 'react'
import { Cake, ArrowRight } from 'lucide-react'
import { personalContent } from '@/data/siteContent'
import { useAudio } from '@/hooks/useAudio'
import { birthdayBurst } from '@/lib/celebration'
import { cn } from '@/lib/utils'

interface LockScreenProps {
  onUnlock: () => void
  reduced: boolean
}

const BIRTH_DAY = personalContent.lockDay
const BIRTH_MONTH = personalContent.lockMonth
const BIRTH_YEAR = personalContent.lockYear

export function LockScreen({ onUnlock, reduced }: LockScreenProps) {
  const { play, prime } = useAudio()
  const [day, setDay] = useState('')
  const [month, setMonth] = useState('')
  const [year, setYear] = useState('')
  const [error, setError] = useState(false)
  const dayRef = useRef<HTMLInputElement | null>(null)
  const monthRef = useRef<HTMLInputElement | null>(null)
  const yearRef = useRef<HTMLInputElement | null>(null)

  const complete = useMemo(
    () => day === BIRTH_DAY && month === BIRTH_MONTH && year === BIRTH_YEAR,
    [day, month, year],
  )

  const handleDay = useCallback(
    (v: string) => {
      setError(false)
      const digits = v.replace(/\D/g, '').slice(0, 2)
      setDay(digits)
      if (digits.length === 2) monthRef.current?.focus()
    },
    [],
  )

  const handleMonth = useCallback(
    (v: string) => {
      setError(false)
      const digits = v.replace(/\D/g, '').slice(0, 2)
      setMonth(digits)
      if (digits.length === 2) yearRef.current?.focus()
    },
    [],
  )

  const handleYear = useCallback(
    (v: string) => {
      setError(false)
      setYear(v.replace(/\D/g, '').slice(0, 4))
    },
    [],
  )

  const submit = useCallback(() => {
    if (complete) {
      prime()
      play('envelope')
      birthdayBurst()
      onUnlock()
    } else {
      play('paper')
      setError(true)
      setDay('')
      setMonth('')
      setYear('')
      dayRef.current?.focus()
    }
  }, [complete, prime, play, onUnlock])

  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-plum-deep px-6 text-center">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        {LIGHTS.map((d, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${d.left}%`,
              top: `${d.top}%`,
              width: d.size,
              height: d.size,
              background: d.warm ? 'rgba(237,154,166,0.22)' : 'rgba(243,216,146,0.2)',
              animation: reduced ? 'none' : `drift-up ${10 + (i % 6)}s linear ${d.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-xs">
        <span className="anim-breathe mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-butter/25 bg-butter/10 text-butter">
          <Cake className="h-7 w-7" strokeWidth={1.5} />
        </span>

        <h1 className="mt-6 text-serif text-2xl leading-snug text-cream sm:text-3xl">
          {personalContent.lockTitle}
        </h1>
        <p className="mt-3 text-hand text-xl leading-snug text-coral-soft/90">
          {personalContent.lockSubtitle}
        </p>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            submit()
          }}
          className="mt-8 flex items-center justify-center gap-2"
        >
          <LockField
            ref={dayRef}
            value={day}
            onChange={handleDay}
            label="day"
            className={cn(error && 'lock-field-error')}
          />
          <span className="text-cream/40">·</span>
          <LockField
            ref={monthRef}
            value={month}
            onChange={handleMonth}
            label="month"
            className={cn(error && 'lock-field-error')}
          />
          <span className="text-cream/40">·</span>
          <LockField
            ref={yearRef}
            value={year}
            onChange={handleYear}
            label="year"
            inputMode="numeric"
            className={cn(error && 'lock-field-error')}
          />
        </form>

        {error && (
          <p className="anim-shake mt-4 text-sm text-blush-dust">
            That\u2019s not the day you were born. Try again, birthday girl.
          </p>
        )}

        <button
          type="button"
          onClick={submit}
          disabled={!complete}
          className={cn(
            'soft-spring mt-6 inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium',
            complete
              ? 'border-butter/60 bg-butter/20 text-butter'
              : 'border-cream/15 bg-cream/5 text-cream/50',
          )}
        >
          {complete ? 'Open your birthday world' : 'Unlock'}
          <ArrowRight className="h-4 w-4" strokeWidth={1.8} />
        </button>
      </div>
    </div>
  )
}

interface LockFieldProps {
  value: string
  onChange: (v: string) => void
  label: string
  inputMode?: 'numeric'
  className?: string
}

const LockField = forwardRef<HTMLInputElement, LockFieldProps>(
  ({ value, onChange, label, inputMode = 'numeric', className }, ref) => {
    return (
      <label className="flex flex-col items-center gap-2">
        <span className="text-[10px] uppercase tracking-[0.2em] text-cream/50">{label}</span>
        <input
          ref={ref}
          type="text"
          inputMode={inputMode}
          autoComplete="off"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={label}
          className={cn(
            'w-[3.25rem] rounded-2xl border border-cream/20 bg-cream/10 px-1 py-3 text-center font-serif text-xl text-cream caret-gold outline-none focus:border-gold/60',
            className,
          )}
        />
      </label>
    )
  },
)

LockField.displayName = 'LockField'

const LIGHTS = Array.from({ length: 10 }, (_, i) => ({
  left: (i * 37 + 11) % 94,
  top: (i * 29 + 6) % 92,
  size: 2 + (i % 3),
  delay: (i % 6) * 1.3,
  warm: i % 2 === 0,
}))
