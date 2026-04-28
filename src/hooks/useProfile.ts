import { useEffect, useState } from 'react'
import type { ProfileDoc } from '../types'
import { saveProfile, subscribeProfile } from '../services/profile'

export function useProfile(uid: string | undefined) {
  const [profile, setProfile] = useState<ProfileDoc | null | undefined>(undefined)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    if (!uid) {
      setProfile(null)
      return
    }
    const unsub = subscribeProfile(uid, setProfile)
    return unsub
  }, [uid])

  const save = async (data: ProfileDoc) => {
    if (!uid) return
    setSaving(true)
    try {
      await saveProfile(uid, data)
    } finally {
      setSaving(false)
    }
  }

  return { profile, saving, save }
}
