import { useEffect, useRef } from 'react'
import { personalContent } from '@/data/siteContent'
import { useSave } from '@/app/providers'
import { useSecrets } from '@/hooks/useSecrets'
import { useToast } from '@/components/ui/Toast'

const IDLE_MS = 20_000

/**
 * Global easter-egg wiring that is not tied to one scene:
 * - idle-stay: after 20s of no interaction, a small toast.
 * - exit-wait: if she tries to leave with progress, one last line.
 */
export function SecretsLayer() {
  const { has, discover } = useSecrets()
  const { toast } = useToast()
  const { state } = useSave()
  const lastActivity = useRef(Date.now())
  const idledOnce = useRef(false)
  const exitPrompted = useRef(false)

  useEffect(() => {
    const mark = () => {
      lastActivity.current = Date.now()
      idledOnce.current = false
    }
    const events: Array<keyof WindowEventMap> = ['pointerdown', 'pointermove', 'keydown', 'touchstart', 'scroll']
    events.forEach((e) => window.addEventListener(e, mark, { passive: true }))

    const timer = window.setInterval(() => {
      const elapsed = Date.now() - lastActivity.current
      if (elapsed >= IDLE_MS && !has('secret-idle') && !idledOnce.current) {
        idledOnce.current = true
        discover('secret-idle')
        toast(personalContent.idleLine)
      }
    }, 2000)

    return () => {
      window.clearInterval(timer)
      events.forEach((e) => window.removeEventListener(e, mark))
    }
  }, [has, discover, toast])

  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      const hasProgress =
        state.stars.length > 0 ||
        state.lettersOpened.length > 0 ||
        state.secrets.length > 0 ||
        state.quizCompleted ||
        state.distanceVisited
      if (!hasProgress || exitPrompted.current) return
      if (sessionStorage.getItem('exit-wait-shown') === '1') return
      sessionStorage.setItem('exit-wait-shown', '1')
      exitPrompted.current = true
      if (!has('secret-exit')) {
        discover('secret-exit')
      }
      e.preventDefault()
      e.returnValue = personalContent.exitLine
      return personalContent.exitLine
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [state, has, discover])

  return null
}
