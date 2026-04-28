import { doc, getDoc, onSnapshot, serverTimestamp, setDoc } from 'firebase/firestore'
import { getDb } from '../lib/firebase'
import type { Appointment, MetaAppointmentsDoc, MetaPrefsDoc, MetaTasksDoc } from '../types'

const tasksRef = (uid: string) => doc(getDb(), 'users', uid, 'meta', 'tasks')
const appointmentsRef = (uid: string) => doc(getDb(), 'users', uid, 'meta', 'appointments')
const prefsRef = (uid: string) => doc(getDb(), 'users', uid, 'meta', 'prefs')

export async function fetchTasksMeta(uid: string): Promise<MetaTasksDoc> {
  const snap = await getDoc(tasksRef(uid))
  if (!snap.exists()) return { completedIds: [] }
  return snap.data() as MetaTasksDoc
}

export function subscribeTasksMeta(uid: string, cb: (m: MetaTasksDoc) => void) {
  return onSnapshot(tasksRef(uid), (snap) => {
    cb(snap.exists() ? (snap.data() as MetaTasksDoc) : { completedIds: [] })
  })
}

export async function setTaskCompleted(
  uid: string,
  taskId: string,
  completed: boolean,
  current: string[],
): Promise<void> {
  const next = completed
    ? [...new Set([...current, taskId])]
    : current.filter((id) => id !== taskId)
  await setDoc(
    tasksRef(uid),
    { completedIds: next, updatedAt: serverTimestamp() },
    { merge: true },
  )
}

export async function fetchAppointmentsMeta(uid: string): Promise<MetaAppointmentsDoc> {
  const snap = await getDoc(appointmentsRef(uid))
  if (!snap.exists()) return { appointments: [] }
  return snap.data() as MetaAppointmentsDoc
}

export function subscribeAppointments(
  uid: string,
  cb: (m: MetaAppointmentsDoc) => void,
) {
  return onSnapshot(appointmentsRef(uid), (snap) => {
    cb(snap.exists() ? (snap.data() as MetaAppointmentsDoc) : { appointments: [] })
  })
}

export async function saveAppointments(uid: string, appointments: Appointment[]): Promise<void> {
  await setDoc(appointmentsRef(uid), {
    appointments,
    updatedAt: serverTimestamp(),
  })
}

export async function fetchPrefs(uid: string): Promise<MetaPrefsDoc> {
  const snap = await getDoc(prefsRef(uid))
  if (!snap.exists()) return {}
  return snap.data() as MetaPrefsDoc
}

export function subscribePrefs(uid: string, cb: (p: MetaPrefsDoc) => void) {
  return onSnapshot(prefsRef(uid), (snap) => {
    cb(snap.exists() ? (snap.data() as MetaPrefsDoc) : {})
  })
}

export async function updatePrefs(uid: string, patch: Partial<MetaPrefsDoc>): Promise<void> {
  await setDoc(prefsRef(uid), { ...patch, updatedAt: serverTimestamp() }, { merge: true })
}
