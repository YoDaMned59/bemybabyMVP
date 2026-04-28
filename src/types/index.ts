import type { Timestamp } from 'firebase/firestore'

export type ChecklistItemRef = {
  id: string
  label: string
  category: string
  checked?: boolean
}

export type ChecklistItemStored = ChecklistItemRef & {
  checked: boolean
  custom?: boolean
}

export type UserListDoc = {
  title: string
  items: ChecklistItemStored[]
  updatedAt?: Timestamp
}

export type ProfileDoc = {
  firstName: string
  dueDate: string | null
}

export type MetaTasksDoc = {
  completedIds: string[]
}

export type Appointment = {
  id: string
  label: string
  date: string
  done: boolean
  templateId?: string
}

export type MetaAppointmentsDoc = {
  appointments: Appointment[]
}

export type MetaPrefsDoc = {
  personalizeNudgeDismissed?: boolean
  pwaInstallDismissed?: boolean
}
