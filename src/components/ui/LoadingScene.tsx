interface LoadingSceneProps {
  label?: string
}

/**
 * The pause between two little rooms. A small planet, orbiting,
 * while the next page of the world folds itself open.
 */
export function LoadingScene({ label = 'opening a little world…' }: LoadingSceneProps) {
  return (
    <div className="flex min-h-dvh w-full flex-col items-center justify-center bg-cream">
      <div className="relative flex h-20 w-20 items-center justify-center" aria-hidden="true">
        <span className="absolute inset-0 rounded-full bg-lavender-soft/60 blur-md anim-breathe" />
        <span className="anim-spin-slow absolute -inset-3">
          <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-gold" />
          <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-blush-dust" />
        </span>
        <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-plum to-lavender-deep shadow-paper">
          <span className="anim-heart-beat block h-4 w-4 rounded-sm bg-cream/90" style={{ rotate: '45deg' }} />
        </span>
      </div>
      <p className="mt-6 text-hand text-xl text-bark-soft anim-fade-in">{label}</p>
    </div>
  )
}
