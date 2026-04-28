import { Mail } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'

export function LoginPage() {
  const navigate = useNavigate()
  const {
    user,
    loading,
    signInWithGoogle,
    signInEmailPassword,
    signUpEmailPassword,
    sendMagicLink,
    completeMagicLinkIfNeeded,
  } = useAuth()

  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [pending, setPending] = useState(false)
  const [magicSent, setMagicSent] = useState(false)

  useEffect(() => {
    let cancelled = false
    completeMagicLinkIfNeeded().then((ok) => {
      if (!cancelled && ok) navigate('/', { replace: true })
    })
    return () => {
      cancelled = true
    }
  }, [completeMagicLinkIfNeeded, navigate])

  if (loading) {
    return (
      <div className="app-shell" aria-busy="true">
        <p className="page-sub">Chargement…</p>
      </div>
    )
  }

  if (user) {
    return <Navigate to="/" replace />
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setPending(true)
    try {
      if (mode === 'login') {
        await signInEmailPassword(email, password)
      } else {
        await signUpEmailPassword(email, password)
      }
      navigate('/', { replace: true })
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Une erreur est survenue.'
      setError(msg)
    } finally {
      setPending(false)
    }
  }

  const onMagic = async () => {
    setError(null)
    setMagicSent(false)
    if (!email.trim()) {
      setError('Indique ton e-mail pour recevoir le lien.')
      return
    }
    setPending(true)
    try {
      await sendMagicLink(email)
      setMagicSent(true)
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Envoi impossible.'
      setError(msg)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="app-shell">
      <h1 className="page-title">BeMyBaby</h1>
      <p className="page-sub">Connecte-toi pour suivre ta grossesse et tes listes.</p>

      <div className="card" style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        <button
          type="button"
          className={mode === 'login' ? 'btn-primary' : 'btn-secondary'}
          style={{ flex: 1 }}
          onClick={() => setMode('login')}
        >
          Connexion
        </button>
        <button
          type="button"
          className={mode === 'register' ? 'btn-primary' : 'btn-secondary'}
          style={{ flex: 1 }}
          onClick={() => setMode('register')}
        >
          Inscription
        </button>
      </div>

      {error && (
        <p role="alert" style={{ color: '#8c2f2f', marginTop: 0 }}>
          {error}
        </p>
      )}

      <form onSubmit={onSubmit} className="card">
        <div className="field">
          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label htmlFor="password">Mot de passe</label>
          <input
            id="password"
            type="password"
            autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
        </div>
        <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={pending}>
          {mode === 'login' ? 'Se connecter' : 'Créer mon compte'}
        </button>
      </form>

      <div className="card">
        <p className="page-sub" style={{ marginTop: 0 }}>
          Ou continue avec
        </p>
        <button
          type="button"
          className="btn-secondary"
          style={{ width: '100%' }}
          onClick={() => {
            setError(null)
            setPending(true)
            signInWithGoogle()
              .then(() => navigate('/', { replace: true }))
              .catch((err: unknown) =>
                setError(err instanceof Error ? err.message : 'Connexion Google impossible.'),
              )
              .finally(() => setPending(false))
          }}
          disabled={pending}
        >
          Google
        </button>
      </div>

      <div className="card">
        <p className="page-sub" style={{ marginTop: 0 }}>
          Connexion sans mot de passe (lien par e-mail)
        </p>
        <button
          type="button"
          className="btn-secondary"
          style={{ width: '100%' }}
          onClick={onMagic}
          disabled={pending}
        >
          <Mail size={18} aria-hidden />
          Recevoir le lien
        </button>
        {magicSent && (
          <p style={{ fontSize: '0.9rem', color: 'var(--muted, #6b5d54)' }}>
            Vérifie ta boîte mail : ouvre le lien sur cet appareil pour te connecter.
          </p>
        )}
      </div>

      <p style={{ fontSize: '0.85rem', textAlign: 'center' }}>
        <Link to="/confidentialite">Confidentialité</Link>
      </p>
    </div>
  )
}
