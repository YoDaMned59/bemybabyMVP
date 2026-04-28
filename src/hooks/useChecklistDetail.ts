import { useCallback, useEffect, useState } from 'react'
import { getChecklistDefinition } from '../data/checklistsConfig'
import type { ChecklistItemStored } from '../types'
import {
  addCustomListItem,
  ensureUserList,
  removeListItem,
  subscribeUserList,
  updateListItems,
} from '../services/lists'

export function useChecklistDetail(uid: string | undefined, listId: string) {
  const [items, setItems] = useState<ChecklistItemStored[] | null>(null)
  const [title, setTitle] = useState<string>('')

  useEffect(() => {
    if (!uid || !listId || !getChecklistDefinition(listId)) {
      setItems(null)
      setTitle('')
      return
    }
    let alive = true
    let unsub: (() => void) | undefined

    void (async () => {
      const initial = await ensureUserList(uid, listId)
      if (!alive) return
      setTitle(initial.title)
      setItems(initial.items)
      unsub = subscribeUserList(uid, listId, (d) => {
        if (!d) return
        setTitle(d.title)
        setItems(d.items)
      })
    })()

    return () => {
      alive = false
      unsub?.()
    }
  }, [uid, listId])

  const toggle = useCallback(
    async (itemId: string, checked: boolean) => {
      if (!uid || !items) return
      const next = items.map((i) => (i.id === itemId ? { ...i, checked } : i))
      setItems(next)
      await updateListItems(uid, listId, next)
    },
    [uid, listId, items],
  )

  const addCustom = useCallback(
    async (label: string, category: string) => {
      if (!uid || !items) return
      await addCustomListItem(uid, listId, label, category, items)
    },
    [uid, listId, items],
  )

  const removeCustom = useCallback(
    async (itemId: string) => {
      if (!uid || !items) return
      await removeListItem(uid, listId, itemId, items)
    },
    [uid, listId, items],
  )

  return { items, title, toggle, addCustom, removeCustom }
}
