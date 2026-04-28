import { useCallback, useEffect, useState } from 'react'
import type { Appointment } from '../types'
import { saveAppointments, subscribeAppointments } from '../services/meta'

function genId() {
  return `appt-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

export function useAppointments(uid: string | undefined) {
  const [appointments, setAppointments] = useState<Appointment[]>([])

  useEffect(() => {
    if (!uid) {
      setAppointments([])
      return
    }
    return subscribeAppointments(uid, (m) => setAppointments(m.appointments ?? []))
  }, [uid])

  const persist = useCallback(
    async (next: Appointment[]) => {
      if (!uid) return
      setAppointments(next)
      await saveAppointments(uid, next)
    },
    [uid],
  )

  const add = useCallback(
    async (label: string, date: string, templateId?: string) => {
      const next: Appointment[] = [
        ...appointments,
        { id: genId(), label: label.trim(), date, done: false, templateId },
      ]
      await persist(next)
    },
    [appointments, persist],
  )

  const updateDate = useCallback(
    async (id: string, date: string) => {
      await persist(appointments.map((a) => (a.id === id ? { ...a, date } : a)))
    },
    [appointments, persist],
  )

  const toggleDone = useCallback(
    async (id: string, done: boolean) => {
      await persist(appointments.map((a) => (a.id === id ? { ...a, done } : a)))
    },
    [appointments, persist],
  )

  const remove = useCallback(
    async (id: string) => {
      await persist(appointments.filter((a) => a.id !== id))
    },
    [appointments, persist],
  )

  return { appointments, add, updateDate, toggleDone, remove }
}
