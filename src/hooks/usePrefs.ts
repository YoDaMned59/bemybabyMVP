import { useEffect, useState } from 'react'
import type { MetaPrefsDoc } from '../types'
import { subscribePrefs, updatePrefs } from '../services/meta'

export function usePrefs(uid: string | undefined) {
  const [prefs, setPrefs] = useState<MetaPrefsDoc>({})

  useEffect(() => {
    if (!uid) {
      setPrefs({})
      return
    }
    return subscribePrefs(uid, setPrefs)
  }, [uid])

  const patch = async (p: Partial<MetaPrefsDoc>) => {
    if (!uid) return
    setPrefs((prev) => ({ ...prev, ...p }))
    await updatePrefs(uid, p)
  }

  return { prefs, patch }
}
