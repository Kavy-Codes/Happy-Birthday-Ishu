import type { LucideIcon } from 'lucide-react'
import {
  Sparkles,
  Mail,
  Images,
  Gamepad2,
  Route as RouteIcon,
  Heart,
  NotebookPen,
  HandHeart,
  Container,
  Telescope,
  Compass,
  DoorOpen,
  Sprout,
  Flower2,
} from 'lucide-react'

export type Route =
  | 'opening'
  | 'intro'
  | 'hub'
  | 'stars'
  | 'garden'
  | 'letters'
  | 'museum'
  | 'quiz'
  | 'distance'
  | 'final'
  | 'notices'
  | 'emergency'
  | 'jar'
  | 'future'
  | 'places'
  | 'door'
  | 'seed'

export interface SceneInfo {
  route: Exclude<Route, 'opening' | 'intro' | 'hub'>
  title: string
  blurb: string
  icon: LucideIcon
  accent: 'blush' | 'lavender' | 'gold' | 'plum'
}

export const hubScenes: SceneInfo[] = [
  {
    route: 'stars',
    title: 'The Star Garden',
    blurb: 'Little things I love, hidden in the sky.',
    icon: Sparkles,
    accent: 'lavender',
  },
  {
    route: 'letters',
    title: 'Open When\u2026',
    blurb: 'Envelopes for the days that need a door.',
    icon: Mail,
    accent: 'blush',
  },
  {
    route: 'notices',
    title: 'Things You Don\u2019t Know I Notice',
    blurb: 'A notebook of quiet observations about you.',
    icon: NotebookPen,
    accent: 'plum',
  },
  {
    route: 'museum',
    title: 'Our Little Museum',
    blurb: 'Small moments, kept carefully.',
    icon: Images,
    accent: 'gold',
  },
  {
    route: 'places',
    title: 'The Places You Exist in My Life',
    blurb: 'Every bubble is a place you live.',
    icon: Compass,
    accent: 'lavender',
  },
  {
    route: 'quiz',
    title: 'How well do you know your husband?',
    blurb: 'A tiny exam. Wife privileges stay safe.',
    icon: Gamepad2,
    accent: 'plum',
  },
  {
    route: 'future',
    title: 'The Version of the Future I Keep Imagining',
    blurb: 'Not the big moments. The ordinary ones.',
    icon: Telescope,
    accent: 'gold',
  },
  {
    route: 'door',
    title: 'If I Were There Right Now\u2026',
    blurb: 'Open this if you wish I was beside you.',
    icon: DoorOpen,
    accent: 'plum',
  },
  {
    route: 'emergency',
    title: 'Your Husband\u2019s Emergency Kit',
    blurb: 'For the days that need a small rescue.',
    icon: HandHeart,
    accent: 'blush',
  },
  {
    route: 'jar',
    title: 'The 100 Tiny Reasons',
    blurb: 'A jar of reasons. Draw one.',
    icon: Container,
    accent: 'gold',
  },
  {
    route: 'seed',
    title: 'How You Changed My World',
    blurb: 'Something is growing. Keep scrolling.',
    icon: Sprout,
    accent: 'lavender',
  },
  {
    route: 'distance',
    title: 'The Distance',
    blurb: 'Kilometers, measured in love.',
    icon: RouteIcon,
    accent: 'lavender',
  },
]

export const GARDEN_SCENE: SceneInfo = {
  route: 'garden',
  title: 'Her Digital Garden',
  blurb: 'Everything you did here grew something.',
  icon: Flower2,
  accent: 'gold',
}

export const FINAL_SCENE: SceneInfo = {
  route: 'final',
  title: 'The Final Letter',
  blurb: 'Something from your husband is waiting.',
  icon: Heart,
  accent: 'gold',
}
