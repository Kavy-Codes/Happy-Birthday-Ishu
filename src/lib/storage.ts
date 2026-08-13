const STORAGE_KEY = 'small-world-for-wife-v1'

export interface SaveState {
  stars: string[]
  secrets: string[]
  lettersOpened: string[]
  quizCompleted: boolean
  quizPerfect: boolean
  wifeMode: boolean
  muted: boolean
  journeyCompleted: boolean
  distanceVisited: boolean
  noticesRead: string[]
  jarNotes: string[]
}

export function createDefaultState(): SaveState {
  return {
    stars: [],
    secrets: [],
    lettersOpened: [],
    quizCompleted: false,
    quizPerfect: false,
    wifeMode: false,
    muted: false,
    journeyCompleted: false,
    distanceVisited: false,
    noticesRead: [],
    jarNotes: [],
  }
}

function isPartialState(value: unknown): value is Partial<SaveState> {
  return typeof value === 'object' && value !== null
}

export function loadState(): SaveState {
  if (typeof window === 'undefined') return createDefaultState()
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultState()
    const parsed: unknown = JSON.parse(raw)
    if (!isPartialState(parsed)) return createDefaultState()
    const defaults = createDefaultState()
    return {
      stars: Array.isArray(parsed.stars) ? parsed.stars : defaults.stars,
      secrets: Array.isArray(parsed.secrets) ? parsed.secrets : defaults.secrets,
      lettersOpened: Array.isArray(parsed.lettersOpened)
        ? parsed.lettersOpened
        : defaults.lettersOpened,
      quizCompleted: parsed.quizCompleted ?? defaults.quizCompleted,
      quizPerfect: parsed.quizPerfect ?? defaults.quizPerfect,
      wifeMode: parsed.wifeMode ?? defaults.wifeMode,
      muted: parsed.muted ?? defaults.muted,
      journeyCompleted: parsed.journeyCompleted ?? defaults.journeyCompleted,
      distanceVisited: parsed.distanceVisited ?? defaults.distanceVisited,
      noticesRead: Array.isArray(parsed.noticesRead) ? parsed.noticesRead : defaults.noticesRead,
      jarNotes: Array.isArray(parsed.jarNotes) ? parsed.jarNotes : defaults.jarNotes,
    }
  } catch {
    return createDefaultState()
  }
}

export function saveState(state: SaveState): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // Private mode or storage full, the site works in-memory.
  }
}
