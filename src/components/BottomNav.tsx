import { CalendarHeart, Home, ListChecks, UserRound } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const linkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'active' : undefined

export function BottomNav() {
  return (
    <nav className="bottom-nav" aria-label="Navigation principale">
      <NavLink to="/" className={linkClass} end>
        <Home aria-hidden />
        Accueil
      </NavLink>
      <NavLink to="/lists" className={linkClass}>
        <ListChecks aria-hidden />
        Listes
      </NavLink>
      <NavLink to="/rdv" className={linkClass}>
        <CalendarHeart aria-hidden />
        RDV
      </NavLink>
      <NavLink to="/profile" className={linkClass}>
        <UserRound aria-hidden />
        Profil
      </NavLink>
    </nav>
  )
}
