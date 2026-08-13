import { useEffect, useRef, useState } from 'react'
import { personalContent } from '@/data/siteContent'
import { useAudio } from '@/hooks/useAudio'
import { birthdayBurst } from '@/lib/celebration'
import { cn } from '@/lib/utils'

interface BirthdayCakeProps {
  onBlown: () => void
  reduced?: boolean
}

const CANDLE_COLORS = ['#e7b8b0', '#f3d892', '#ed9aa6', '#e2c999', '#d3c8e0', '#e7b8b0', '#f3d892'] as const

/**
 * The birthday cake. Tap each candle to blow it out (with a little puff of
 * smoke). When every candle is out, the whole thing burns bright.
 */
export function BirthdayCake({ onBlown, reduced }: BirthdayCakeProps) {
  const { play } = useAudio()
  const [blown, setBlown] = useState<boolean[]>(() =>
    Array.from({ length: personalContent.cakeCandles }, () => false),
  )
  const firedRef = useRef(false)

  const blow = (index: number) => {
    if (blown[index]) return
    play('paper')
    setBlown((prev) => {
      if (prev[index]) return prev
      const next = [...prev]
      next[index] = true
      return next
    })
  }

  // The last candle flickering out triggers the light-up. Listed here so it
  // fires exactly once, no matter how fast the candles are tapped.
  useEffect(() => {
    if (blown.length > 0 && blown.every(Boolean) && !firedRef.current) {
      firedRef.current = true
      play('chime')
      birthdayBurst()
      onBlown()
    }
  }, [blown, play, onBlown])

  const allOut = blown.every(Boolean)

  return (
    <div className="relative mx-auto w-[min(66vw,240px)] select-none">
      {/* plate */}
      <div
        className="absolute -bottom-2 left-1/2 h-4 w-[120%] -translate-x-1/2 rounded-[50%]"
        style={{ background: 'radial-gradient(ellipse at 50% 30%, #f1e6d2, #d9c9a8)', boxShadow: '0 6px 16px rgba(61,48,39,0.25)' }}
        aria-hidden="true"
      />

      {/* bottom tier */}
      <div
        className="relative h-[74px] w-full overflow-hidden rounded-[18px]"
        style={{ background: 'linear-gradient(180deg, #ed9aa6 0%, #e7b8b0 40%, #d8959d 100%)', boxShadow: '0 10px 24px rgba(61,48,39,0.22)' }}
        aria-hidden="true"
      >
        {/* frosting drips */}
        <div className="absolute inset-x-0 top-0 flex justify-around" aria-hidden="true">
          {Array.from({ length: 9 }).map((_, i) => (
            <span
              key={i}
              className="block"
              style={{
                width: 12 + (i % 2) * 4,
                height: 14 + (i % 3) * 6,
                borderBottomLeftRadius: 10,
                borderBottomRightRadius: 10,
                background: '#fdf3e3',
              }}
            />
          ))}
        </div>
        <span
          className="absolute inset-0 block"
          style={{ background: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.14) 0 8px, transparent 8px 16px)' }}
        />
      </div>

      {/* upper tier */}
      <div
        className="relative mx-auto h-[56px] w-[76%] -mt-2 overflow-hidden rounded-[16px]"
        style={{ background: 'linear-gradient(180deg, #f3d892 0%, #e2c999 100%)', boxShadow: '0 8px 18px rgba(61,48,39,0.18)' }}
        aria-hidden="true"
      >
        <div className="absolute inset-x-0 top-0 flex justify-around" aria-hidden="true">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className="block"
              style={{
                width: 12 + (i % 2) * 4,
                height: 12 + (i % 3) * 5,
                borderBottomLeftRadius: 10,
                borderBottomRightRadius: 10,
                background: '#fdf3e3',
              }}
            />
          ))}
        </div>
      </div>

      {/* candles + topper, standing on the upper tier */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2">
        {/* the "17" topper */}
        <div
          className="absolute left-1/2 -top-[68px] -translate-x-1/2"
          style={{ opacity: reduced || allOut ? 1 : 0.85 }}
          aria-hidden="true"
        >
          <span className="mx-auto block h-[34px] w-[3px] rounded-full bg-[#8d7ba6]/70" />
          <span
            className="anim-wish-glow mx-auto -mt-1 flex h-[34px] w-[52px] items-center justify-center rounded-[10px] text-base font-semibold tracking-wide text-plum-deep"
            style={{ background: 'linear-gradient(180deg, #f8cdd3, #ed9aa6)', boxShadow: '0 4px 12px rgba(93,58,80,0.3)' }}
          >
            {personalContent.birthdayAge}
          </span>
        </div>

        <div className="flex items-end justify-center gap-[1px]">
          {blown.map((out, i) => (
            <button
              key={i}
              type="button"
              onClick={() => blow(i)}
              aria-label={`blow out candle ${i + 1}`}
              className={cn(
                'soft-spring relative flex h-[74px] w-[27px] flex-col items-center justify-end rounded-lg',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold',
              )}
            >
              {/* flame */}
              <span
                className={cn('relative mb-1 block', !out && 'anim-flame-flicker')}
                style={{ width: 13, height: 13, opacity: out ? 0 : 1 }}
                aria-hidden="true"
              >
                {!out && (
                  <span
                    className="absolute inset-0 block rounded-[50%_50%_50%_50%/60%_60%_40%_40%]"
                    style={{
                      background: 'radial-gradient(circle at 50% 30%, #fdf1c4, #f3a34b 50%, #e86a5c)',
                      boxShadow: '0 0 14px 3px rgba(243,163,75,0.55)',
                    }}
                  />
                )}
              </span>

              {/* blown smoke */}
              {out && (
                <span
                  className="anim-smoke-puff absolute top-1 block h-4 w-4 rounded-full"
                  style={{ background: 'rgba(93,70,54,0.22)', filter: 'blur(1px)' }}
                  aria-hidden="true"
                />
              )}

              {/* wax */}
              <span className="relative">
                <span
                  className="block h-1 w-[5px] rounded-sm"
                  style={{ background: '#6b4a3a', left: '50%', margin: '0 auto' }}
                  aria-hidden="true"
                />
                <span
                  className="block h-[42px] w-[9px] rounded-b-[3px] rounded-t-[2px]"
                  style={{
                    background: `repeating-linear-gradient(45deg, ${CANDLE_COLORS[i % CANDLE_COLORS.length]} 0 3px, #fdf3e3 3px 6px)`,
                    boxShadow: 'inset -2px 0 3px rgba(0,0,0,0.12)',
                  }}
                  aria-hidden="true"
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}