import { useEffect, useState } from 'react'
import { setTaskCompleted, subscribeTasksMeta } from '../services/meta'

export function useTasksMeta(uid: string | undefined) {
  const [completedIds, setCompletedIds] = useState<string[]>([])

  useEffect(() => {
    if (!uid) {
      setCompletedIds([])
      return
    }
    return subscribeTasksMeta(uid, (m) => setCompletedIds(m.completedIds ?? []))
  }, [uid])

  const toggleTask = async (taskId: string, done: boolean) => {
    if (!uid) return
    await setTaskCompleted(uid, taskId, done, completedIds)
  }

  return { completedIds, toggleTask }
}
