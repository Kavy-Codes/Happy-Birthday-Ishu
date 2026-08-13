import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { isTouchDevice } from '@/lib/utils'
import { prefersReducedMotion } from '@/lib/animation'

gsap.registerPlugin(ScrollTrigger)

/**
 * Lenis smooth scrolling, desktop only, so mobile touch feel
 * and native momentum are never compromised.
 */
export function useSmoothScroll() {
  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return

    const lenis = new Lenis({
      lerp: 0.09,
      wheelMultiplier: 1,
    })

    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
    }
  }, [])
}
