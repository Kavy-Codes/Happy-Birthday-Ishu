export type MemoryObjectType = 'phone' | 'headphones' | 'polaroid' | 'calendar' | 'book'

export interface MemorySong {
  title: string
  artist: string
}

export interface Memory {
  id: string
  type: MemoryObjectType
  date: string
  title: string
  story: string
  image?: string
  imageAlt?: string
  song?: MemorySong
  playTrack?: 'goodlooking'
  hiddenNote?: string
}
