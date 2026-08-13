import { useEffect, useRef } from 'react'
import type { Letter } from '@/types/letter'
import { cn } from '@/lib/utils'

interface LetterProps {
  letter: Letter
  variant?: 'note' | 'full'
  className?: string
}

/**
 * Letter body, an elegant serif composition.
 * Optional voice note plays through the <audio> element.
 */
export function Letter({ letter, variant = 'full', className }: LetterProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const paragraphs = el.querySelectorAll<HTMLElement>('[data-letter-line]')
    const shouldAnimate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!shouldAnimate) return

    paragraphs.forEach((p, i) => {
      const delay = 0.08 * i + 0.1
      p.style.opacity = '0'
      p.style.transform = 'translateY(10px)'
      p.style.transition = 'opacity 0.7s ease, transform 0.7s ease'
      p.style.transitionDelay = `${delay}s`
    })
    const raf = requestAnimationFrame(() => {
      paragraphs.forEach((p) => {
        p.style.opacity = '1'
        p.style.transform = 'translateY(0)'
      })
    })
    return () => cancelAnimationFrame(raf)
  }, [letter])

  return (
    <div ref={containerRef} className={cn('text-left', className)}>
      <h3 className="text-serif text-xl font-semibold text-plum">{letter.title}</h3>

      {letter.image && (
        <img
          src={letter.image}
          alt={letter.imageAlt ?? 'A memory inside this letter'}
          loading="lazy"
          decoding="async"
          className="mx-auto my-4 block max-h-[52vh] w-full rounded-md object-contain shadow-soft"
        />
      )}

      {variant === 'full' ? (
        <div className="mt-4 space-y-3">
          {letter.body.map((paragraph, i) => (
            <p
              key={i}
              data-letter-line
              className="text-serif text-[17px] leading-relaxed text-bark"
            >
              {paragraph}
            </p>
          ))}
        </div>
      ) : (
        <p data-letter-line className="mt-3 text-serif text-[16px] italic text-bark-soft">
          {letter.body[0]}
        </p>
      )}

      {letter.signoff && (
        <p data-letter-line className="mt-5 text-hand text-xl text-plum">
          {letter.signoff}
        </p>
      )}

      {letter.voiceNote && (
        <div data-letter-line className="mt-5 rounded-lg bg-blush-soft/60 p-3">
          <p className="mb-2 text-xs uppercase tracking-[0.16em] text-plum/70">
            {letter.voiceLabel ?? 'a voice note for you'}
          </p>
          <audio controls preload="none" className="w-full" src={letter.voiceNote}>
            Your browser does not support audio.
          </audio>
        </div>
      )}
    </div>
  )
}
