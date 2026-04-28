import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'
import { useProfile } from '../hooks/useProfile'
import type { ProfileDoc } from '../types'

export function ProfilePage() {
  const { user, signOut } = useAuth()
  const { profile, save, saving } = useProfile(user?.uid)

  const [firstName, setFirstName] = useState('')
  const [dueDate, setDueDate] = useState('')

  useEffect(() => {
    if (!profile) return
    setFirstName(profile.firstName ?? '')
    setDueDate(profile.dueDate ?? '')
  }, [profile])

  const onSave = async (e: React.FormEvent) => {
    e.preventDefault()
    const payload: ProfileDoc = {
      firstName: firstName.trim(),
      dueDate: dueDate || null,
    }
    await save(payload)
  }

  return (
    <>
      <h1 className="page-title">Profil</h1>
      <p className="page-sub">Comment tu veux qu’on t’appelle et ta date prévue pour les calculs.</p>

      <form onSubmit={onSave} className="card">
        <div className="field">
          <label htmlFor="firstName">Prénom ou pseudo</label>
          <input
            id="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            placeholder="Ex. : Marie"
            autoComplete="given-name"
          />
        </div>
        <div className="field">
          <label htmlFor="dueDate">Date prévue d’accouchement</label>
          <input
            id="dueDate"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
        <button type="submit" className="btn-primary" disabled={saving}>
          {saving ? 'Enregistrement…' : 'Enregistrer'}
        </button>
      </form>

      <section className="card">
        <h2 style={{ fontSize: '1rem', margin: '0 0 0.75rem' }}>Compte</h2>
        <p className="page-sub" style={{ margin: '0 0 0.5rem' }}>
          E-mail : {user?.email ?? '—'}
        </p>
        <button type="button" className="btn-secondary" onClick={() => signOut()}>
          Se déconnecter
        </button>
      </section>

      <p style={{ fontSize: '0.9rem' }}>
        <Link to="/confidentialite">Politique de confidentialité</Link>
      </p>
    </>
  )
}
