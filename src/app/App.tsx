import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import type { Route } from '@/app/routes'
import { useAudio } from '@/hooks/useAudio'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { SecretsLayer } from '@/components/effects/SecretsLayer'
import { WifeModeDecor } from '@/components/effects/WifeModeDecor'
import { useSmoothScroll } from '@/hooks/useSmoothScroll'
import { useSave } from '@/app/providers'
import { isFinalUnlocked } from '@/lib/unlock'
import { OpeningPortal } from '@/components/scenes/OpeningPortal'
import { FoundYouScene } from '@/components/scenes/FoundYouScene'
import { WorldMap } from '@/components/scenes/WorldMap'
import { LockScreen } from '@/components/ui/LockScreen'
import { LoadingScene } from '@/components/ui/LoadingScene'
import { SceneTransition } from '@/components/ui/SceneTransition'

const StarGarden = lazy(() =>
  import('@/components/scenes/StarGarden').then((m) => ({ default: m.StarGarden })),
)
const LetterDrawer = lazy(() =>
  import('@/components/scenes/LetterDrawer').then((m) => ({ default: m.LetterDrawer })),
)
const MemoryMuseum = lazy(() =>
  import('@/components/scenes/MemoryMuseum').then((m) => ({ default: m.MemoryMuseum })),
)
const WifeQuiz = lazy(() =>
  import('@/components/scenes/WifeQuiz').then((m) => ({ default: m.WifeQuiz })),
)
const DistanceScene = lazy(() =>
  import('@/components/scenes/DistanceScene').then((m) => ({ default: m.DistanceScene })),
)
const FinalLetter = lazy(() =>
  import('@/components/scenes/FinalLetter').then((m) => ({ default: m.FinalLetter })),
)
const NotebookScene = lazy(() =>
  import('@/components/scenes/NotebookScene').then((m) => ({ default: m.NotebookScene })),
)
const EmergencyKit = lazy(() =>
  import('@/components/scenes/EmergencyKit').then((m) => ({ default: m.EmergencyKit })),
)
const ReasonJar = lazy(() =>
  import('@/components/scenes/ReasonJar').then((m) => ({ default: m.ReasonJar })),
)
const FutureScene = lazy(() =>
  import('@/components/scenes/FutureScene').then((m) => ({ default: m.FutureScene })),
)
const PlacesScene = lazy(() =>
  import('@/components/scenes/PlacesScene').then((m) => ({ default: m.PlacesScene })),
)
const DoorScene = lazy(() =>
  import('@/components/scenes/DoorScene').then((m) => ({ default: m.DoorScene })),
)
const SeedScene = lazy(() =>
  import('@/components/scenes/SeedScene').then((m) => ({ default: m.SeedScene })),
)
const DigitalGarden = lazy(() =>
  import('@/components/scenes/DigitalGarden').then((m) => ({ default: m.DigitalGarden })),
)

function SceneLoader({ children }: { children: React.ReactNode }) {
  return (
    <SceneTransition>
      <Suspense fallback={<LoadingScene />}>{children}</Suspense>
    </SceneTransition>
  )
}

export function App() {
  const [route, setRoute] = useState<Route>('opening')
  const { state, setJourneyCompleted } = useSave()
  const reduced = useReducedMotion()
  const { startAmbient } = useAudio()

  const [unlocked, setUnlocked] = useState(() => {
    try {
      return window.localStorage.getItem('small-world-locked') === 'open'
    } catch {
      return false
    }
  })

  const handleUnlock = useCallback(() => {
    try {
      window.localStorage.setItem('small-world-locked', 'open')
    } catch {
      // ignore
    }
    setUnlocked(true)
  }, [])

  useSmoothScroll()

  const enterWorld = useCallback(() => {
    startAmbient()
    setRoute('intro')
  }, [startAmbient])

  const goHub = useCallback(() => setRoute('hub'), [])

  const navigate = useCallback(
    (next: Route) => {
      setRoute(next)
    },
    [],
  )

  const finishJourney = useCallback(() => {
    setJourneyCompleted()
  }, [setJourneyCompleted])

  useEffect(() => {
    document.body.classList.toggle('wife-mode', state.wifeMode)
    return () => document.body.classList.remove('wife-mode')
  }, [state.wifeMode])

  return (
    <div className="relative min-h-dvh">
      <div className="grain-overlay" aria-hidden="true" />

      {!unlocked && <LockScreen onUnlock={handleUnlock} reduced={reduced} />}

      {unlocked && state.wifeMode && <WifeModeDecor reduced={reduced} />}

      {unlocked && route === 'opening' && (
        <OpeningPortal onEnter={enterWorld} reduced={reduced} />
      )}

      {unlocked && route === 'intro' && <FoundYouScene onDone={goHub} reduced={reduced} />}

      {unlocked && route === 'hub' && (
        <SceneTransition>
          <WorldMap
            state={state}
            onNavigate={navigate}
            finalUnlocked={isFinalUnlocked(state)}
          />
        </SceneTransition>
      )}

      {unlocked && route === 'stars' && (
        <SceneLoader>
          <StarGarden onBack={goHub} reduced={reduced} />
        </SceneLoader>
      )}
      {unlocked && route === 'letters' && (
        <SceneLoader>
          <LetterDrawer onBack={goHub} />
        </SceneLoader>
      )}
      {unlocked && route === 'museum' && (
        <SceneLoader>
          <MemoryMuseum onBack={goHub} />
        </SceneLoader>
      )}
      {unlocked && route === 'quiz' && (
        <SceneLoader>
          <WifeQuiz onBack={goHub} reduced={reduced} />
        </SceneLoader>
      )}
      {unlocked && route === 'distance' && (
        <SceneLoader>
          <DistanceScene onBack={goHub} reduced={reduced} />
        </SceneLoader>
      )}
      {unlocked && route === 'final' && (
        <SceneLoader>
          <FinalLetter
            onBack={goHub}
            reduced={reduced}
            onComplete={finishJourney}
          />
        </SceneLoader>
      )}
      {unlocked && route === 'notices' && (
        <SceneLoader>
          <NotebookScene onBack={goHub} />
        </SceneLoader>
      )}
      {unlocked && route === 'emergency' && (
        <SceneLoader>
          <EmergencyKit onBack={goHub} />
        </SceneLoader>
      )}
      {unlocked && route === 'jar' && (
        <SceneLoader>
          <ReasonJar onBack={goHub} reduced={reduced} />
        </SceneLoader>
      )}
      {unlocked && route === 'future' && (
        <SceneLoader>
          <FutureScene onBack={goHub} />
        </SceneLoader>
      )}
      {unlocked && route === 'places' && (
        <SceneLoader>
          <PlacesScene onBack={goHub} />
        </SceneLoader>
      )}
      {unlocked && route === 'door' && (
        <SceneLoader>
          <DoorScene onBack={goHub} reduced={reduced} />
        </SceneLoader>
      )}
      {unlocked && route === 'seed' && (
        <SceneLoader>
          <SeedScene onBack={goHub} reduced={reduced} />
        </SceneLoader>
      )}
      {unlocked && route === 'garden' && (
        <SceneLoader>
          <DigitalGarden onBack={goHub} />
        </SceneLoader>
      )}

      <SecretsLayer />
    </div>
  )
}
