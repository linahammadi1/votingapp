import { NavLink, useNavigate } from 'react-router-dom'
import './Navigation.css'

export default function Navigation() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('currentUser')
    navigate('/')
  }

  return (
    <nav className="nav-top">

      <NavLink to="/welcome" className="nav-link">Accueil</NavLink>
      <NavLink to="/vote" className="nav-link">Vote</NavLink>
      <NavLink to="/result" className="nav-link">Résultat</NavLink>
      <NavLink to="/settings" className="nav-link">Paramètres</NavLink>

      {/* LOGOUT BUTTON */}
      <button className="nav-link logout-btn" onClick={handleLogout}>
        Déconnexion
      </button>
    </nav>
  )
}
