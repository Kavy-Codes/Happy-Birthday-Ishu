import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { loadState, saveState } from '@/lib/storage'
import type { SaveState } from '@/lib/storage'

interface SaveContextValue {
  state: SaveState

  discoverSecret: (id: string) => void
  isSecretDiscovered: (id: string) => boolean
  discoveredSecretCount: number

  discoverStar: (id: string) => void
  isStarDiscovered: (id: string) => boolean
  discoveredStarCount: number

  markLetterOpened: (id: string) => void
  lettersOpenedCount: number
  hasOpenedLetter: (id: string) => boolean

  setQuizDone: (perfect: boolean) => void

  setWifeMode: () => void
  setMuted: (muted: boolean) => void
  setJourneyCompleted: () => void
  setDistanceVisited: () => void

  markNoticeRead: (id: string) => void
  noticesReadCount: number
  hasReadNotice: (id: string) => boolean

  markJarNote: (id: string) => void
  jarNotes: string[]
}

const SaveContext = createContext<SaveContextValue | null>(null)

function toggleUnique(list: string[], id: string): string[] {
  return list.includes(id) ? list : [...list, id]
}

export function SaveProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SaveState>(() => loadState())

  const update = useCallback((updater: (prev: SaveState) => SaveState) => {
    setState((prev) => {
      const next = updater(prev)
      saveState(next)
      return next
    })
  }, [])

  const value = useMemo<SaveContextValue>(() => {
    return {
      state,

      discoverSecret: (id) =>
        update((prev) => ({ ...prev, secrets: toggleUnique(prev.secrets, id) })),
      isSecretDiscovered: (id) => state.secrets.includes(id),
      discoveredSecretCount: state.secrets.length,

      discoverStar: (id) =>
        update((prev) => ({ ...prev, stars: toggleUnique(prev.stars, id) })),
      isStarDiscovered: (id) => state.stars.includes(id),
      discoveredStarCount: state.stars.length,

      markLetterOpened: (id) =>
        update((prev) => ({ ...prev, lettersOpened: toggleUnique(prev.lettersOpened, id) })),
      lettersOpenedCount: state.lettersOpened.length,
      hasOpenedLetter: (id) => state.lettersOpened.includes(id),

      setQuizDone: (perfect) =>
        update((prev) => ({ ...prev, quizCompleted: true, quizPerfect: perfect })),

      setWifeMode: () => update((prev) => ({ ...prev, wifeMode: true })),
      setMuted: (muted) => update((prev) => ({ ...prev, muted })),
      setJourneyCompleted: () => update((prev) => ({ ...prev, journeyCompleted: true })),
      setDistanceVisited: () => update((prev) => ({ ...prev, distanceVisited: true })),

      markNoticeRead: (id) =>
        update((prev) => ({ ...prev, noticesRead: toggleUnique(prev.noticesRead, id) })),
      noticesReadCount: state.noticesRead.length,
      hasReadNotice: (id) => state.noticesRead.includes(id),

      markJarNote: (id) =>
        update((prev) => ({ ...prev, jarNotes: toggleUnique(prev.jarNotes, id) })),
      jarNotes: state.jarNotes,
    }
  }, [state, update])

  return <SaveContext.Provider value={value}>{children}</SaveContext.Provider>
}

// The context hook lives next to its provider on purpose: both are part of
// the same "save" module. oxlint's fast-refresh rule is disabled for it.
// oxlint-disable-next-line react/only-export-components
export function useSave(): SaveContextValue {
  const ctx = useContext(SaveContext)
  if (!ctx) throw new Error('useSave must be used inside SaveProvider')
  return ctx
}
