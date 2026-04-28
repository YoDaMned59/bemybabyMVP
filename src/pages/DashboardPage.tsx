import { ArrowRight, Sparkles } from 'lucide-react'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { blurbForWeek } from '../data/pregnancyWeeks'
import { tasksForWeek } from '../data/pregnancyTasks'
import { tipForToday } from '../data/dailyTips'
import { useAppointments } from '../hooks/useAppointments'
import { useListsSummary } from '../hooks/useListsSummary'
import { useProfile } from '../hooks/useProfile'
import { useTasksMeta } from '../hooks/useTasksMeta'
import { useAuth } from '../contexts/useAuth'
import {
  formatDueDateLabel,
  getPregnancyWeekFromDueDate,
  greetingForHour,
} from '../utils/pregnancy'

export function DashboardPage() {
  const { user } = useAuth()
  const uid = user?.uid
  const { profile } = useProfile(uid)
  const summaries = useListsSummary(uid)
  const { completedIds, toggleTask } = useTasksMeta(uid)
  const { appointments } = useAppointments(uid)

  const firstName = profile?.firstName?.trim() || ''
  const week =
    profile?.dueDate != null && profile.dueDate !== ''
      ? getPregnancyWeekFromDueDate(profile.dueDate)
      : null

  const globalPercent =
    summaries && summaries.length
      ? Math.round(summaries.reduce((a, s) => a + s.percent, 0) / summaries.length)
      : 0

  const weekTasks = tasksForWeek(week)

  const nextRdv = useMemo(() => {
    const pending = appointments.filter((a) => !a.done)
    if (pending.length === 0) return null
    const sorted = [...pending].sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    )
    return sorted[0] ?? null
  }, [appointments])

  return (
    <>
      <header>
        <h1 className="page-title">
          {greetingForHour()}
          {firstName ? `, ${firstName}` : ''} !
        </h1>
        <p className="page-sub">Voici où tu en es aujourd’hui.</p>
      </header>

      <section className="card">
        <span className="chip">Semaine</span>
        {week != null ? (
          <>
            <p style={{ fontSize: '1.5rem', fontWeight: 700, margin: '0.35rem 0' }}>
              {week}e semaine
            </p>
            {profile?.dueDate && (
              <p className="page-sub" style={{ margin: 0 }}>
                Date prévue : {formatDueDateLabel(profile.dueDate)}
              </p>
            )}
          </>
        ) : (
          <p style={{ margin: '0.5rem 0 0' }}>
            Ajoute ta <Link to="/profile">date prévue</Link> pour afficher ta semaine de grossesse.
          </p>
        )}
      </section>

      <section className="card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={18} aria-hidden />
          <strong>Conseil du jour</strong>
        </div>
        <p style={{ margin: '0.5rem 0 0' }}>{tipForToday()}</p>
      </section>

      <section className="card">
        <strong>Rappel selon ta semaine</strong>
        <p style={{ margin: '0.5rem 0 0' }}>{blurbForWeek(week)}</p>
      </section>

      <section className="card">
        <strong>Progression globale</strong>
        <p className="page-sub" style={{ margin: '0.25rem 0 0' }}>
          Moyenne de toutes tes listes.
        </p>
        <div className="progress-bar" aria-label={`Progression ${globalPercent} pour cent`}>
          <div className="progress-bar__fill" style={{ width: `${globalPercent}%` }} />
        </div>
        <p style={{ fontSize: '0.9rem', margin: '0.5rem 0 0' }}>{globalPercent} %</p>
      </section>

      {week != null && weekTasks.length > 0 && (
        <section className="card">
          <strong>Tâches pour ta semaine</strong>
          <ul style={{ listStyle: 'none', padding: 0, margin: '0.75rem 0 0' }}>
            {weekTasks.map((t) => {
              const done = completedIds.includes(t.id)
              return (
                <li key={t.id} style={{ marginBottom: '0.5rem' }}>
                  <label style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={(e) => toggleTask(t.id, e.target.checked)}
                    />
                    <span>{t.label}</span>
                  </label>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong>Tes listes</strong>
          <Link to="/lists" className="btn-ghost" style={{ padding: '0.25rem 0.5rem' }}>
            Voir tout <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
        {summaries === null && <p className="page-sub">Chargement…</p>}
        {summaries && (
          <ul style={{ listStyle: 'none', padding: 0, margin: '0.75rem 0 0' }}>
            {summaries.slice(0, 3).map((s) => (
              <li key={s.id} style={{ marginBottom: '0.6rem' }}>
                <Link to={`/lists/${s.id}`}>
                  {s.title} — {s.percent} %
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <strong>Rendez-vous</strong>
          <Link to="/rdv">Gérer</Link>
        </div>
        <p className="page-sub" style={{ margin: '0.5rem 0 0' }}>
          {nextRdv
            ? `Prochain : ${nextRdv.label} — ${new Date(nextRdv.date).toLocaleDateString('fr-FR')}`
            : 'Ajoute tes examens et consultations dans l’onglet RDV.'}
        </p>
      </section>
    </>
  )
}
