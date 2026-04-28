import { Trash2 } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getChecklistDefinition } from '../data/checklistsConfig'
import { useAuth } from '../contexts/useAuth'
import { useChecklistDetail } from '../hooks/useChecklistDetail'
import { useProfile } from '../hooks/useProfile'
import { usePrefs } from '../hooks/usePrefs'
import { listProgress } from '../services/lists'
import type { ChecklistItemStored } from '../types'

export function ListDetailPage() {
  const { listId = '' } = useParams()
  const { user } = useAuth()
  const def = listId ? getChecklistDefinition(listId) : undefined
  const { items, title, toggle, addCustom, removeCustom } = useChecklistDetail(
    user?.uid,
    listId,
  )
  const { profile } = useProfile(user?.uid)
  const { prefs, patch } = usePrefs(user?.uid)

  const [label, setLabel] = useState('')
  const [category, setCategory] = useState('Personnalisé')

  const grouped = useMemo(() => {
    const m = new Map<string, ChecklistItemStored[]>()
    if (!items) return m
    for (const it of items) {
      const c = it.category || 'Autre'
      if (!m.has(c)) m.set(c, [])
      m.get(c)!.push(it)
    }
    return m
  }, [items])

  const percent = items ? listProgress(items) : 0
  const profileIncomplete =
    !profile?.firstName?.trim() ||
    profile?.dueDate == null ||
    profile.dueDate === ''
  const anyChecked = items?.some((i) => i.checked) ?? false
  const showNudge =
    profileIncomplete && anyChecked && !prefs.personalizeNudgeDismissed

  if (!listId || !def) {
    return (
      <p>
        Liste inconnue. <Link to="/lists">Retour</Link>
      </p>
    )
  }

  return (
    <>
      <Link to="/lists" className="page-sub" style={{ display: 'inline-block', marginBottom: '0.5rem' }}>
        ← Toutes les listes
      </Link>
      <h1 className="page-title">{title || def?.title}</h1>
      <p className="page-sub">{def?.description}</p>

      <div className="card">
        <strong>Progression</strong>
        <div className="progress-bar" style={{ marginTop: '0.5rem' }}>
          <div className="progress-bar__fill" style={{ width: `${percent}%` }} />
        </div>
        <p style={{ margin: '0.35rem 0 0', fontSize: '0.9rem' }}>{percent} %</p>
      </div>

      {showNudge && (
        <div className="card" style={{ background: '#fff8e6', borderColor: '#e8d9a8' }}>
          <strong>Complète ton profil</strong>
          <p className="page-sub" style={{ margin: '0.35rem 0 0.75rem' }}>
            Avec ton prénom et ta date prévue, on pourra te proposer des rappels adaptés à ta semaine.
          </p>
          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            <Link to="/profile" className="btn-primary" style={{ textDecoration: 'none' }}>
              Aller au profil
            </Link>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => patch({ personalizeNudgeDismissed: true })}
            >
              Plus tard
            </button>
          </div>
        </div>
      )}

      {items === null && <p>Chargement…</p>}
      {items &&
        [...grouped.entries()].map(([cat, rows]) => (
          <section key={cat} className="card">
            <h2 style={{ fontSize: '1rem', margin: '0 0 0.75rem' }}>{cat}</h2>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {rows.map((it) => (
                <li
                  key={it.id}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.5rem',
                    marginBottom: '0.55rem',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={it.checked}
                    onChange={(e) => toggle(it.id, e.target.checked)}
                    id={`chk-${it.id}`}
                    aria-label={it.label}
                  />
                  <label htmlFor={`chk-${it.id}`} style={{ flex: 1 }}>
                    {it.label}
                  </label>
                  {it.custom && (
                    <button
                      type="button"
                      className="btn-ghost"
                      aria-label={`Supprimer ${it.label}`}
                      onClick={() => removeCustom(it.id)}
                      style={{ padding: '0.2rem' }}
                    >
                      <Trash2 size={18} aria-hidden />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}

      <section className="card">
        <h2 style={{ fontSize: '1rem', margin: '0 0 0.75rem' }}>Ajouter une ligne</h2>
        <div className="field">
          <label htmlFor="custom-label">Libellé</label>
          <input
            id="custom-label"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="Ex. : Gigoteuse en laine"
          />
        </div>
        <div className="field">
          <label htmlFor="custom-cat">Catégorie</label>
          <input
            id="custom-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </div>
        <button
          type="button"
          className="btn-primary"
          onClick={() => {
            if (!label.trim()) return
            void addCustom(label, category)
            setLabel('')
          }}
        >
          Ajouter
        </button>
      </section>
    </>
  )
}
