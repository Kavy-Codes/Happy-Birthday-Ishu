import { createContext, useCallback, useContext, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Heart } from 'lucide-react'
import { cn } from '@/lib/utils'

interface Toast {
  id: number
  message: string
  icon?: 'sparkle'
  leaving?: boolean
}

interface ToastContextValue {
  toast: (message: string) => void
}

const ToastContext = createContext<ToastContextValue | null>(null)

let nextId = 1

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const timers = useRef<Record<number, number>>({})

  const remove = useCallback((id: number) => {
    setToasts((list) => list.filter((t) => t.id !== id))
    const timer = timers.current[id]
    if (timer) window.clearTimeout(timer)
    delete timers.current[id]
  }, [])

  const dismiss = useCallback((id: number) => {
    setToasts((list) =>
      list.map((t) => (t.id === id ? { ...t, leaving: true } : t)),
    )
    timers.current[id] = window.setTimeout(() => remove(id), 240)
  }, [remove])

  const toast = useCallback(
    (message: string) => {
      const id = nextId++
      setToasts((list) => [...list, { id, message, icon: 'sparkle' }])
      timers.current[id] = window.setTimeout(() => dismiss(id), 4200)
    },
    [dismiss],
  )

  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 top-[max(1rem,var(--safe-top))] z-[120] flex flex-col items-center gap-2 px-4"
      >
        {toasts.map((t) => (
          <div
            key={t.id}
            role="status"
            className={cn(
              'paper-surface pointer-events-auto flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 text-sm text-bark anim-toast-in',
              t.leaving && 'anim-toast-out',
            )}
          >
            <Heart className="h-4 w-4 fill-blush-dust/40 text-blush-dust" strokeWidth={1.8} />
            <span>{t.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

// The context hook lives next to its provider on purpose: both are part of
// the same "toast" module. oxlint's fast-refresh rule is disabled for it.
// oxlint-disable-next-line react/only-export-components
export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}
