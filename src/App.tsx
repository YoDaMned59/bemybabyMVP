import { Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/AppLayout'
import { ConfigGuard } from './components/ConfigGuard'
import { ProtectedRoute } from './components/ProtectedRoute'
import { AuthProvider } from './contexts/AuthProvider'
import { DashboardPage } from './pages/DashboardPage'
import { ListDetailPage } from './pages/ListDetailPage'
import { ListsPage } from './pages/ListsPage'
import { LoginPage } from './pages/LoginPage'
import { PrivacyPage } from './pages/PrivacyPage'
import { ProfilePage } from './pages/ProfilePage'
import { RdvPage } from './pages/RdvPage'

export default function App() {
  return (
    <ConfigGuard>
      <AuthProvider>
        <Routes>
          <Route path="/confidentialite" element={<PrivacyPage />} />
          <Route path="/connexion" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="lists" element={<ListsPage />} />
              <Route path="lists/:listId" element={<ListDetailPage />} />
              <Route path="rdv" element={<RdvPage />} />
              <Route path="profile" element={<ProfilePage />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </ConfigGuard>
  )
}
