import { Howl } from 'howler'
import { assetUrl } from '@/lib/utils'

export type SoundName = 'envelope' | 'sparkle' | 'chime' | 'paper'
export type MusicTrack = 'love' | 'golden' | 'goodlooking'

const SOUND_FILES: Record<SoundName, string> = {
  envelope: assetUrl('/audio/envelope-open.mp3'),
  sparkle: assetUrl('/audio/star-sparkle.mp3'),
  chime: assetUrl('/audio/soft-chime.mp3'),
  paper: assetUrl('/audio/paper.mp3'),
}

// love, Love of Akıncı, the main background music
// golden, Golden Brown x Love Story, for the most emotional parts
// goodlooking, Good Looking by Suki Waterhouse, the first song we shared
const MUSIC_FILES: Record<MusicTrack, string> = {
  love: assetUrl('/audio/love-of-akinci.mp3'),
  golden: assetUrl('/audio/golden-brown-lovestory.mp3'),
  goodlooking: assetUrl('/audio/good-looking.mp3'),
}

const SFX_VOLUME: Record<SoundName, number> = {
  envelope: 0.3,
  sparkle: 0.25,
  chime: 0.28,
  paper: 0.22,
}

const MUSIC_VOLUME: Record<MusicTrack, number> = {
  love: 0.3,
  golden: 0.28,
  goodlooking: 0.4,
}

// Golden Brown starts 20 seconds in: the intro build-up is cut, the song
// opens right on the good part.
const MUSIC_START_OFFSET: Partial<Record<MusicTrack, number>> = {
  golden: 20,
}

const CROSSFADE_MS = 1400
const FADE_OUT_MS = 1200

type SoundState = 'unloaded' | 'ready' | 'missing'

class SoundEngine {
  private sfx: Partial<Record<SoundName, Howl>> = {}
  private sfxStates: Record<SoundName, SoundState> = {
    envelope: 'unloaded',
    sparkle: 'unloaded',
    chime: 'unloaded',
    paper: 'unloaded',
  }
  private music: Partial<Record<MusicTrack, Howl>> = {}
  private musicStates: Record<MusicTrack, SoundState> = {
    love: 'unloaded',
    golden: 'unloaded',
    goodlooking: 'unloaded',
  }
  /** The howler sound id that is playing for each track, if any. */
  private musicIds: Partial<Record<MusicTrack, number>> = {}
  /** The last volume we set for each track's active playback. */
  private musicVolumes: Partial<Record<MusicTrack, number>> = {}
  /** One-shot good-looking playbacks still running (max one). */
  private oneShots = new Set<number>()

  private currentMusic: MusicTrack | null = null
  /** A track that was asked to play but was still loading. */
  private queuedTrack: MusicTrack | null = null
  /** Tracks whose play was blocked by autoplay policy and need a gesture. */
  private pendingRetry = new Set<MusicTrack>()
  private retryBound = false
  private wantAmbient = false
  muted = false

  // ---- Change subscription (used by the song switcher to stay in sync) ----

  private listeners = new Set<() => void>()

  subscribe(fn: () => void): () => void {
    this.listeners.add(fn)
    return () => {
      this.listeners.delete(fn)
    }
  }

  private notify(): void {
    for (const fn of this.listeners) fn()
  }

  // ---- Unlock / prime ----

  /**
   * Call this inside a user gesture (e.g. the first unlock tap). It resumes
   * the AudioContext and starts loading every track, so the next tap can
   * start music synchronously within the gesture instead of being blocked.
   */
  prime(): void {
    try {
      if (Howler.ctx && Howler.ctx.state === 'suspended') {
        Howler.ctx.resume().catch(() => {})
      }
    } catch {
      // ignore
    }
    for (const name of ['envelope', 'sparkle', 'chime', 'paper'] as SoundName[]) {
      if (this.sfxStates[name] === 'unloaded') this.loadSfx(name)
    }
    for (const track of ['love', 'golden', 'goodlooking'] as MusicTrack[]) {
      if (this.musicStates[track] === 'unloaded') this.loadMusic(track)
    }
    this.bindRetry()
  }

  /** Retry any queued/blocked music on the next user gesture. */
  private bindRetry(): void {
    if (this.retryBound) return
    this.retryBound = true
    const retry = () => {
      document.removeEventListener('pointerdown', retry, true)
      document.removeEventListener('touchend', retry, true)
      document.removeEventListener('keydown', retry, true)
      document.removeEventListener('click', retry, true)
      this.retryBound = false
      this.retryPending()
    }
    document.addEventListener('pointerdown', retry, true)
    document.addEventListener('touchend', retry, true)
    document.addEventListener('keydown', retry, true)
    document.addEventListener('click', retry, true)
  }

  private retryPending(): void {
    for (const track of this.pendingRetry) {
      this.pendingRetry.delete(track)
      if (track === 'goodlooking') this.playGoodLooking()
      else this.startMusic(track)
    }
    if (this.queuedTrack) {
      const track = this.queuedTrack
      this.queuedTrack = null
      if (track === 'goodlooking') this.playGoodLooking()
      else this.startMusic(track)
    }
  }

  // ---- SFX ----

  private getSfx(name: SoundName): Howl | undefined {
    const state = this.sfxStates[name]
    if (state === 'ready') return this.sfx[name]
    if (state === 'missing') return undefined
    if (state === 'unloaded') {
      this.loadSfx(name)
      return undefined
    }
    return undefined
  }

  private loadSfx(name: SoundName): void {
    try {
      const howl = new Howl({
        src: [SOUND_FILES[name]],
        volume: SFX_VOLUME[name],
        preload: true,
        onload: () => {
          this.sfxStates[name] = 'ready'
        },
        onloaderror: () => {
          this.sfxStates[name] = 'missing'
        },
        onplayerror: () => {
          this.sfxStates[name] = 'missing'
        },
      })
      this.sfx[name] = howl
    } catch {
      this.sfxStates[name] = 'missing'
    }
  }

  play(name: SoundName): void {
    if (this.muted) return
    const howl = this.getSfx(name)
    if (!howl) return
    try {
      howl.play()
    } catch {
      // silently ignore
    }
  }

  // ---- Music ----

  private getMusic(track: MusicTrack): Howl | undefined {
    const state = this.musicStates[track]
    if (state === 'ready') return this.music[track]
    if (state === 'missing') return undefined
    if (state === 'unloaded') {
      this.loadMusic(track)
      return undefined
    }
    return undefined
  }

  private loadMusic(track: MusicTrack): void {
    try {
      const howl = new Howl({
        src: [MUSIC_FILES[track]],
        volume: 0,
        preload: true,
        html5: true,
        onload: () => {
          this.musicStates[track] = 'ready'
          if (this.queuedTrack === track) {
            this.queuedTrack = null
            if (track === 'goodlooking') {
              this.playGoodLooking()
            } else {
              this.startMusic(track)
            }
          }
        },
        onloaderror: () => {
          this.musicStates[track] = 'missing'
        },
        onplayerror: () => {
          // The track loaded fine but autoplay blocked playback (mobile
          // browsers block play() outside a user gesture). Keep it ready
          // and retry on the next gesture instead of killing it forever.
          this.musicStates[track] = 'ready'
          this.pendingRetry.add(track)
          this.bindRetry()
        },
      })
      this.music[track] = howl
    } catch {
      this.musicStates[track] = 'missing'
    }
  }

  /** Fade one specific playback of a track to a target volume. */
  private fadeTrack(track: MusicTrack, to: number, duration: number): void {
    const howl = this.music[track]
    const id = this.musicIds[track]
    if (!howl || id == null) return
    const from = this.musicVolumes[track] ?? 0
    this.musicVolumes[track] = to
    try {
      howl.fade(from, to, duration, id)
    } catch {
      // ignore
    }
  }

  /** Start (or keep) `track` as the single looping background music. */
  private startMusic(track: MusicTrack): void {
    const howl = this.getMusic(track)
    if (!howl) {
      if (this.musicStates[track] === 'unloaded') this.queuedTrack = track
      return
    }
    const id = this.musicIds[track]
    if (this.currentMusic === track && id != null && howl.playing(id)) {
      // Already the current track and playing, never start a second copy.
      // Just bring the volume back up in case it was ducked.
      this.fadeTrack(track, MUSIC_VOLUME[track], 900)
      return
    }
    // Stop any leftover instance so playbacks never stack.
    if (id != null) {
      try {
        howl.stop(id)
      } catch {
        // ignore
      }
    }
    howl.loop(true)
    const newId = howl.play()
    if (newId == null) return
    this.musicIds[track] = newId
    this.musicVolumes[track] = 0
    this.currentMusic = track
    const start = MUSIC_START_OFFSET[track]
    if (start && start > 0) {
      try {
        howl.seek(start, newId)
      } catch {
        // ignore
      }
    }
    this.fadeTrack(track, MUSIC_VOLUME[track], CROSSFADE_MS)
    this.notify()
  }

  /** Crossfade into a looping track. */
  private playMusic(track: MusicTrack): void {
    if (this.muted) return
    if (track === 'goodlooking') return // one-shot only, see playGoodLooking
    const prevTrack = this.currentMusic
    if (prevTrack && prevTrack !== track) {
      this.fadeTrack(prevTrack, 0, FADE_OUT_MS)
      const pTrack = prevTrack
      const previous = this.music[prevTrack]
      window.setTimeout(() => {
        if (this.currentMusic !== pTrack) {
          const pid = this.musicIds[pTrack]
          if (pid != null && previous) {
            try {
              previous.pause(pid)
            } catch {
              // ignore
            }
          }
        }
      }, FADE_OUT_MS + 150)
    }
    this.startMusic(track)
  }

  private fadeOutCurrent(): void {
    const prevTrack = this.currentMusic
    if (!prevTrack) return
    const howl = this.music[prevTrack]
    const id = this.musicIds[prevTrack]
    this.currentMusic = null
    this.notify()
    if (!howl || id == null) return
    this.fadeTrack(prevTrack, 0, 900)
    window.setTimeout(() => {
      if (this.muted || this.currentMusic !== prevTrack) {
        try {
          howl.pause(id)
        } catch {
          // ignore
        }
      }
    }, 1000)
  }

  startAmbient(): void {
    this.wantAmbient = true
    this.playMusic('love')
  }

  stopAmbient(): void {
    this.wantAmbient = false
    this.fadeOutCurrent()
  }

  /** Crossfade to Golden Brown x Love Story (emotional scenes). */
  playGolden(): void {
    this.playMusic('golden')
  }

  /** Crossfade back to Love of Akıncı, the main background music. */
  playLove(): void {
    this.playMusic('love')
  }

  /** Play Good Looking once (the first song we shared), ducking the bg. */
  playGoodLooking(): void {
    if (this.muted) return
    const howl = this.getMusic('goodlooking')
    if (!howl) {
      if (this.musicStates.goodlooking === 'unloaded') this.queuedTrack = 'goodlooking'
      return
    }
    if (this.oneShots.size > 0) return // already playing, don't stack
    const bgTrack = this.currentMusic
    const bgBase = bgTrack ? MUSIC_VOLUME[bgTrack] : 0
    if (bgTrack) {
      this.fadeTrack(bgTrack, Math.max(bgBase * 0.35, 0.05), 800)
    }
    try {
      howl.loop(false)
      const id = howl.play()
      if (id == null) return
      this.oneShots.add(id)
      try {
        howl.volume(0, id)
      } catch {
        // ignore
      }
      howl.fade(0, MUSIC_VOLUME.goodlooking, 900, id)
      howl.once('end', (endedId: number) => {
        this.oneShots.delete(endedId)
        if (bgTrack && !this.muted && this.currentMusic === bgTrack) {
          this.fadeTrack(bgTrack, bgBase, 1200)
        }
      })
    } catch {
      // ignore
    }
  }

  lowerAmbient(): void {
    if (!this.currentMusic) return
    this.fadeTrack(this.currentMusic, MUSIC_VOLUME[this.currentMusic] * 0.28, 1200)
  }

  restoreAmbient(): void {
    if (this.wantAmbient && this.currentMusic !== 'love') {
      this.playMusic('love')
      return
    }
    if (!this.currentMusic) return
    this.fadeTrack(this.currentMusic, MUSIC_VOLUME[this.currentMusic], 1200)
  }

  setMuted(muted: boolean): void {
    this.muted = muted
    if (muted) {
      this.fadeOutCurrent()
      for (const id of this.oneShots) {
        try {
          this.music.goodlooking?.pause(id)
        } catch {
          // ignore
        }
      }
      this.oneShots.clear()
    } else if (this.wantAmbient) {
      this.playMusic('love')
    }
  }

  getCurrentTrack(): MusicTrack | null {
    return this.currentMusic
  }
}

export const soundEngine = new SoundEngine()

// Read-only handle for tests / quick sanity checks in the console.
;(window as unknown as { forWifeAudio: SoundEngine }).forWifeAudio = soundEngine
