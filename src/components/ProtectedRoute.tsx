import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../contexts/useAuth'

export function ProtectedRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="app-shell" aria-busy="true">
        <p className="page-sub">Chargement…</p>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/connexion" replace />
  }

  return <Outlet />
}
