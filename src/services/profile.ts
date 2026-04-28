import { doc, getDoc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import { getDb } from '../lib/firebase'
import type { ProfileDoc } from '../types'

const profilePath = (uid: string) => doc(getDb(), 'users', uid, 'profile', 'main')

export async function fetchProfile(uid: string): Promise<ProfileDoc | null> {
  const snap = await getDoc(profilePath(uid))
  if (!snap.exists()) return null
  return snap.data() as ProfileDoc
}

export function subscribeProfile(uid: string, cb: (p: ProfileDoc | null) => void) {
  return onSnapshot(profilePath(uid), (snap) => {
    cb(snap.exists() ? (snap.data() as ProfileDoc) : null)
  })
}

export async function saveProfile(uid: string, data: ProfileDoc): Promise<void> {
  await setDoc(
    profilePath(uid),
    {
      firstName: data.firstName.trim(),
      dueDate: data.dueDate,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  )
}
