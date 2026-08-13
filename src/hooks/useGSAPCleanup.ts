import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

/**
 * Runs a GSAP setup function inside a scoped context and
 * guarantees full cleanup (context revert + ScrollTrigger kill)
 * when the component unmounts.
 */
export function useGSAPCleanup(
  setup: (ctx: { gsap: typeof gsap; context: () => Element | null }) => void,
  deps: React.DependencyList = [],
): React.RefObject<HTMLDivElement | null> {
  const ref = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      setup({ gsap, context: () => ref.current })
    }, ref)

    return () => {
      context.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return ref
}
