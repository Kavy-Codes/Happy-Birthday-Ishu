import { useCallback, useEffect } from 'react'
import { useSave } from '@/app/providers'
import { soundEngine } from '@/lib/audio'
import type { SoundName } from '@/lib/audio'

export function useAudio() {
  const { state, setMuted } = useSave()

  useEffect(() => {
    soundEngine.setMuted(state.muted)
  }, [state.muted])

  const play = useCallback((name: SoundName) => {
    soundEngine.play(name)
  }, [])

  const prime = useCallback(() => {
    soundEngine.prime()
  }, [])

  const startAmbient = useCallback(() => {
    soundEngine.startAmbient()
  }, [])

  const stopAmbient = useCallback(() => {
    soundEngine.stopAmbient()
  }, [])

  const playGolden = useCallback(() => {
    soundEngine.playGolden()
  }, [])

  const playLove = useCallback(() => {
    soundEngine.playLove()
  }, [])

  const playGoodLooking = useCallback(() => {
    soundEngine.playGoodLooking()
  }, [])

  const toggleMute = useCallback(() => {
    setMuted(!state.muted)
  }, [setMuted, state.muted])

  return {
    muted: state.muted,
    toggleMute,
    play,
    prime,
    startAmbient,
    stopAmbient,
    playGolden,
    playLove,
    playGoodLooking,
  }
}
