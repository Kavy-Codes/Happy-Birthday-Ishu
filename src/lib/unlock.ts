import type { SaveState } from '@/lib/storage'
import { stars } from '@/data/stars'

export function isFinalUnlocked(state: SaveState): boolean {
  const starsPct = stars.length > 0 ? state.stars.length / stars.length : 0
  const starsOk = starsPct >= 0.6
  const lettersOk = state.lettersOpened.length >= 3
  const quizOk = state.quizCompleted
  return starsOk && lettersOk && quizOk
}
