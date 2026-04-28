import { useEffect, useState } from 'react'
import { allChecklistIds, getChecklistDefinition } from '../data/checklistsConfig'
import { ensureUserList, listProgress, subscribeUserList } from '../services/lists'
import type { UserListDoc } from '../types'

export type ListSummary = {
  id: string
  title: string
  description: string
  percent: number
}

export function useListsSummary(uid: string | undefined) {
  const [summaries, setSummaries] = useState<ListSummary[] | null>(null)

  useEffect(() => {
    if (!uid) {
      setSummaries(null)
      return
    }

    let cancelled = false
    const ids = allChecklistIds()
    const docs: Record<string, UserListDoc | null> = {}

    const recompute = () => {
      if (cancelled) return
      const next: ListSummary[] = ids.map((id) => {
        const def = getChecklistDefinition(id)
        const doc = docs[id]
        const percent = doc ? listProgress(doc.items) : 0
        return {
          id,
          title: def?.title ?? id,
          description: def?.description ?? '',
          percent,
        }
      })
      setSummaries(next)
    }

    const unsubs = ids.map((listId) => {
      ensureUserList(uid, listId).then((doc) => {
        docs[listId] = doc
        recompute()
      })
      return subscribeUserList(uid, listId, (d) => {
        docs[listId] = d
        recompute()
      })
    })

    return () => {
      cancelled = true
      unsubs.forEach((u) => u())
    }
  }, [uid])

  return summaries
}
