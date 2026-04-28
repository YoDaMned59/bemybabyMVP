import { Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { appointmentTemplates } from '../data/appointmentTemplates'
import { useAuth } from '../contexts/useAuth'
import { useAppointments } from '../hooks/useAppointments'

export function RdvPage() {
  const { user } = useAuth()
  const { appointments, add, updateDate, toggleDone, remove } = useAppointments(user?.uid)

  const [open, setOpen] = useState(false)
  const [label, setLabel] = useState('')
  const [date, setDate] = useState('')

  const sorted = [...appointments].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  )

  return (
    <>
      <h1 className="page-title">Rendez-vous</h1>
      <p className="page-sub">Note tes examens et consultations ; coche quand c’est fait.</p>

      <button type="button" className="btn-primary" style={{ width: '100%', marginBottom: '1rem' }} onClick={() => setOpen(true)}>
        <Plus size={18} aria-hidden />
        Ajouter un rendez-vous
      </button>

      {open && (
        <div
          className="card"
          role="dialog"
          aria-modal="true"
          aria-labelledby="rdv-dialog-title"
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 id="rdv-dialog-title" style={{ fontSize: '1rem', margin: 0 }}>
              Nouveau rendez-vous
            </h2>
            <button
              type="button"
              className="btn-ghost"
              aria-label="Fermer"
              onClick={() => setOpen(false)}
            >
              ×
            </button>
          </div>
          <p className="page-sub">Modèles</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '0.75rem' }}>
            {appointmentTemplates.map((t) => (
              <button
                key={t.id}
                type="button"
                className="btn-secondary"
                style={{ fontSize: '0.8rem', padding: '0.35rem 0.5rem' }}
                onClick={() => {
                  setLabel(t.label)
                }}
              >
                {t.label}
                {t.defaultWeekHint ? ` (${t.defaultWeekHint})` : ''}
              </button>
            ))}
          </div>
          <div className="field">
            <label htmlFor="rdv-label">Libellé</label>
            <input id="rdv-label" value={label} onChange={(e) => setLabel(e.target.value)} />
          </div>
          <div className="field">
            <label htmlFor="rdv-date">Date</label>
            <input id="rdv-date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              if (!label.trim() || !date) return
              void add(label, date)
              setLabel('')
              setDate('')
              setOpen(false)
            }}
          >
            Enregistrer
          </button>
        </div>
      )}

      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {sorted.map((a) => (
          <li key={a.id} className="card">
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
              <input
                type="checkbox"
                checked={a.done}
                onChange={(e) => toggleDone(a.id, e.target.checked)}
                id={`appt-${a.id}`}
              />
              <div style={{ flex: 1 }}>
                <label htmlFor={`appt-${a.id}`} style={{ fontWeight: 600 }}>
                  {a.label}
                </label>
                <div className="field" style={{ marginBottom: 0, marginTop: '0.5rem' }}>
                  <label htmlFor={`appt-date-${a.id}`} className="sr-only">
                    Date du rendez-vous
                  </label>
                  <input
                    id={`appt-date-${a.id}`}
                    type="date"
                    value={a.date.slice(0, 10)}
                    onChange={(e) => updateDate(a.id, e.target.value)}
                  />
                </div>
              </div>
              <button
                type="button"
                className="btn-ghost"
                aria-label={`Supprimer ${a.label}`}
                onClick={() => remove(a.id)}
              >
                <Trash2 size={18} aria-hidden />
              </button>
            </div>
          </li>
        ))}
      </ul>

      {appointments.length === 0 && !open && (
        <p className="page-sub">Tu n’as pas encore de rendez-vous enregistré.</p>
      )}
    </>
  )
}
