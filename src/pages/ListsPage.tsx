import { Link } from 'react-router-dom'
import { useListsSummary } from '../hooks/useListsSummary'
import { useAuth } from '../contexts/useAuth'

export function ListsPage() {
  const { user } = useAuth()
  const summaries = useListsSummary(user?.uid)

  return (
    <>
      <h1 className="page-title">Tes listes</h1>
      <p className="page-sub">Coche au fil de l’eau : tout est sauvegardé sur ton compte.</p>

      {summaries === null && <p>Chargement…</p>}
      {summaries && (
        <div style={{ display: 'grid', gap: '0.75rem' }}>
          {summaries.map((s) => (
            <Link key={s.id} to={`/lists/${s.id}`} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <strong>{s.title}</strong>
                  <p className="page-sub" style={{ margin: '0.35rem 0 0' }}>
                    {s.description}
                  </p>
                </div>
                <span className="chip">{s.percent} %</span>
              </div>
              <div className="progress-bar" aria-hidden>
                <div className="progress-bar__fill" style={{ width: `${s.percent}%` }} />
              </div>
            </Link>
          ))}
        </div>
      )}
    </>
  )
}
