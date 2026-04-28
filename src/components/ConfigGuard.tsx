import type { ReactNode } from 'react'
import { isFirebaseConfigured } from '../lib/firebase'

export function ConfigGuard({ children }: { children: ReactNode }) {
  if (!isFirebaseConfigured()) {
    return (
      <div className="error-banner" role="alert">
        <strong>Configuration Firebase manquante.</strong>
        <p style={{ margin: '0.5rem 0 0' }}>
          Copie <code>.env.example</code> vers <code>.env</code> et renseigne toutes les variables{' '}
          <code>VITE_FIREBASE_*</code>, puis relance le serveur de dev.
        </p>
      </div>
    )
  }
  return <>{children}</>
}
