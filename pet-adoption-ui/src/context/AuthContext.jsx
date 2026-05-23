// =============================================
// src/context/AuthContext.jsx
// =============================================
// React Context lets us share auth state
// (user, token) across the whole app without
// passing props through every component.

import { createContext, useContext, useState, useEffect } from 'react'

// Create the context object
const AuthContext = createContext(null)

// ── AuthProvider ────────────────────────────
// Wrap the whole app in this so any component
// can call useAuth() to get user info.
export function AuthProvider({ children }) {
  const [user, setUser]   = useState(null)
  const [token, setToken] = useState(null)
  const [loading, setLoading] = useState(true)

  // On first load, check if there's a saved token
  useEffect(() => {
    const savedToken = localStorage.getItem('token')
    const savedUser  = localStorage.getItem('user')
    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  // Called after a successful login or register
  const login = (userData, jwtToken) => {
    setUser(userData)
    setToken(jwtToken)
    localStorage.setItem('token', jwtToken)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  // Clear everything on logout
  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isLoggedIn: !!token, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

// ── Custom hook ─────────────────────────────
// Makes it easy to use auth in any component:
// const { user, isLoggedIn, logout } = useAuth()
export function useAuth() {
  return useContext(AuthContext)
}
