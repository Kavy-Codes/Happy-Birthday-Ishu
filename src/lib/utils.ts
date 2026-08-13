export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export function formatProgress(found: number, total: number): string {
  return `${found} / ${total}`
}

export function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(pointer: coarse)').matches
}

/**
 * Resolve an asset that lives in `public/` to a URL that works under any
 * base path (domain root, GitHub Pages /<repo>/, …). Pass the path exactly
 * as it appears in the repo, e.g. assetUrl('/audio/love-of-akinci.mp3').
 */
export function assetUrl(path: string): string {
  const base = import.meta.env.BASE_URL ?? '/'
  return `${base.replace(/\/+$/, '')}${path}`
}
