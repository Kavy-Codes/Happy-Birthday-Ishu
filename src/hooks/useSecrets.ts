import { useCallback, useMemo } from 'react'
import { useSave } from '@/app/providers'
import { secrets as secretMeta } from '@/data/secrets'

export function useSecrets() {
  const {
    state,
    discoverSecret,
    isSecretDiscovered,
    discoveredSecretCount,
  } = useSave()

  const total = secretMeta.length

  const discoveredSecrets = useMemo(() => {
    return secretMeta
      .filter((s) => state.secrets.includes(s.id))
      .map((s) => ({ ...s, discovered: true }))
  }, [state.secrets])

  const lockSecret = useCallback(
    (id: string) => {
      if (!isSecretDiscovered(id)) discoverSecret(id)
    },
    [discoverSecret, isSecretDiscovered],
  )

  return {
    total,
    discovered: discoveredSecrets,
    count: discoveredSecretCount,
    discover: lockSecret,
    has: isSecretDiscovered,
  }
}
