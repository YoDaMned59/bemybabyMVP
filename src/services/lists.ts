import {
  doc,
  getDoc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore'
import { getDb } from '../lib/firebase'
import type { ChecklistItemStored, UserListDoc } from '../types'
import { getChecklistDefinition } from '../data/checklistsConfig'

const listRef = (uid: string, listId: string) =>
  doc(getDb(), 'users', uid, 'lists', listId)

function defaultItemsFromConfig(listId: string): ChecklistItemStored[] {
  const def = getChecklistDefinition(listId)
  if (!def) return []
  return def.items.map((i) => ({
    id: i.id,
    label: i.label,
    category: i.category,
    checked: false,
  }))
}

export async function ensureUserList(uid: string, listId: string): Promise<UserListDoc> {
  const def = getChecklistDefinition(listId)
  if (!def) {
    throw new Error(`Liste inconnue : ${listId}`)
  }
  const ref = listRef(uid, listId)
  const snap = await getDoc(ref)
  if (snap.exists()) {
    return snap.data() as UserListDoc
  }
  const title = def.title
  const items = defaultItemsFromConfig(listId)
  const payload: UserListDoc = { title, items }
  await setDoc(ref, { ...payload, updatedAt: serverTimestamp() })
  return payload
}

export function subscribeUserList(
  uid: string,
  listId: string,
  cb: (doc: UserListDoc | null) => void,
) {
  return onSnapshot(listRef(uid, listId), (snap) => {
    cb(snap.exists() ? (snap.data() as UserListDoc) : null)
  })
}

export async function updateListItems(
  uid: string,
  listId: string,
  items: ChecklistItemStored[],
): Promise<void> {
  const ref = listRef(uid, listId)
  await updateDoc(ref, {
    items,
    updatedAt: serverTimestamp(),
  })
}

export async function addCustomListItem(
  uid: string,
  listId: string,
  label: string,
  category: string,
  currentItems: ChecklistItemStored[],
): Promise<void> {
  const id = `custom-${Date.now()}`
  const next: ChecklistItemStored[] = [
    ...currentItems,
    {
      id,
      label: label.trim(),
      category: category.trim() || 'Personnalisé',
      checked: false,
      custom: true,
    },
  ]
  await updateListItems(uid, listId, next)
}

export async function removeListItem(
  uid: string,
  listId: string,
  itemId: string,
  currentItems: ChecklistItemStored[],
): Promise<void> {
  const item = currentItems.find((i) => i.id === itemId)
  if (!item?.custom) return
  await updateListItems(
    uid,
    listId,
    currentItems.filter((i) => i.id !== itemId),
  )
}

export function listProgress(items: ChecklistItemStored[]): number {
  if (items.length === 0) return 0
  const done = items.filter((i) => i.checked).length
  return Math.round((done / items.length) * 100)
}
