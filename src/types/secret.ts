export interface Secret {
  id: string
  trigger: string
  title: string
  reward: string
  discovered: boolean
}

export type SecretTrigger =
  | 'moon-taps'
  | 'footer-star'
  | 'hold-heart'
  | 'idle-stay'
  | 'repeat-taps'
  | 'photo-behind'
  | 'quiz-perfect'
  | 'letters-all'
  | 'page-title'
  | 'progress-tap'
  | 'particle-tap'
  | 'wife-mode'
  | 'museum-hidden'
  | 'cloud-tap'
  | 'final-scene'
  | 'forever-hidden'
  | 'notebook-all'
  | 'emergency-kit'
  | 'jar-draw'
  | 'jar-empty'
  | 'future-peek'
  | 'places-home'
  | 'door-open'
  | 'seed-grown'
  | 'garden-bloom'
  | 'distance-button'
  | 'scared-letter'
  | 'welcome-back'
  | 'goodnight-time'
  | 'exit-wait'
  | 'all-secrets'
