export interface Letter {
  id: string
  trigger: string
  title: string
  body: string[]
  signoff: string
  image?: string
  imageAlt?: string
  voiceNote?: string
  voiceLabel?: string
}
