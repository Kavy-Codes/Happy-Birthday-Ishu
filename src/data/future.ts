export interface FutureCard {
  id: string
  icon: 'sofa' | 'work' | 'tv' | 'food' | 'walk' | 'goodnight'
  title: string
  note: string
}

// ============================================================
// FUTURE, "The Version of the Future I Keep Imagining"
// Ordinary moments, kept warm. Edit the notes freely.
// ============================================================

export const futureCards: FutureCard[] = [
  {
    id: 'future-01',
    icon: 'sofa',
    title: 'Sitting together, doing nothing',
    note: 'Doing nothing with you still counts as my favourite plan.',
  },
  {
    id: 'future-02',
    icon: 'work',
    title: 'Working in the same room',
    note: 'You studying, me working, and the quiet between us that says everything.',
  },
  {
    id: 'future-03',
    icon: 'tv',
    title: 'Arguing over what to watch',
    note: 'I will let you win. I will let you win every single time.',
  },
  {
    id: 'future-04',
    icon: 'food',
    title: 'Getting food together',
    note: 'Sharing a meal from the same table instead of the same phone.',
  },
  {
    id: 'future-05',
    icon: 'walk',
    title: 'Walking somewhere with no rush',
    note: 'Any street, any weather, as long as you are beside me.',
  },
  {
    id: 'future-06',
    icon: 'goodnight',
    title: 'Saying goodnight in person',
    note: 'Finally not having to say goodnight through a screen.',
  },
]
