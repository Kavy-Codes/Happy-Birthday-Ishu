export type KitItemType =
  | 'hug'
  | 'reassurance'
  | 'smile'
  | 'music'
  | 'badnight'
  | 'wifey'

export interface KitItem {
  id: string
  type: KitItemType
  label: string
  message: string
}

// ============================================================
// EMERGENCY KIT, "Your Husband's Emergency Kit"
// For the days that need a small rescue. Edit messages freely.
// ============================================================

export const kitItems: KitItem[] = [
  {
    id: 'kit-hug',
    type: 'hug',
    label: 'Virtual hug',
    message: 'Wrapped around you right now. Squeeze back, wife.',
  },
  {
    id: 'kit-reassurance',
    type: 'reassurance',
    label: 'Reassurance',
    message: 'Whatever it is, we will figure it out together. I am not going anywhere.',
  },
  {
    id: 'kit-smile',
    type: 'smile',
    label: 'Emergency smile',
    message: 'I miss the sound of your laugh. Try it once for me, I know you can still find it.',
  },
  {
    id: 'kit-music',
    type: 'music',
    label: 'Listen to this',
    message: 'Our songs are playing somewhere in this little world. Go find them.',
  },
  {
    id: 'kit-badnight',
    type: 'badnight',
    label: 'For bad nights',
    message: 'Close your eyes. I am keeping the night watch from here.',
  },
  {
    id: 'kit-wifey',
    type: 'wifey',
    label: 'Wife reminder',
    message: 'You are loved. You are important. And yes, you are still my wife.',
  },
]
