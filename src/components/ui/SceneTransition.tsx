import type { ReactNode } from 'react'

/**
 * Wraps a routed scene so it drifts in as it mounts.
 * Keyed by route in App so every switch replays the entrance.
 */
export function SceneTransition({ children }: { children: ReactNode }) {
  return (
    <div className="anim-scene-enter min-h-dvh w-full">
      <div className="anim-scene-settle min-h-dvh w-full">{children}</div>
    </div>
  )
}
