// =============================================
// src/components/Navbar.jsx
// =============================================

import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { isLoggedIn, user, logout } = useAuth()
  const navigate  = useNavigate()
  const location  = useLocation()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  // Helper to mark the active link
  const isActive = (path) => location.pathname === path ? 'nav-link active' : 'nav-link'

  return (
    <nav className="navbar">
      <div className="container navbar-inner">

        {/* Brand */}
        <Link to="/" className="navbar-brand">
          🐾 PawsHome
        </Link>

        {/* Links */}
        <div className="navbar-links">
          <Link to="/" className={isActive('/')}>Browse Pets</Link>

          {isLoggedIn ? (
            <>
              <Link to="/favorites"  className={isActive('/favorites')}>❤️ Favorites</Link>
              <Link to="/add-pet"    className={isActive('/add-pet')}>+ Add Pet</Link>
              <span className="nav-username">Hi, {user?.username}</span>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login"    className={isActive('/login')}>Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Register</Link>
            </>
          )}
        </div>

      </div>
    </nav>
  )
}
