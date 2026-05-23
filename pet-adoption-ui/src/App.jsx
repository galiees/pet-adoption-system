// =============================================
// src/App.jsx - Root Component + Routes
// =============================================

import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Navbar from './components/Navbar'
import Pets from './pages/Pets'
import Login from './pages/Login'
import Register from './pages/Register'
import AddPet from './pages/AddPet'
import Favorites from './pages/Favorites'

// ── Protected Route wrapper ─────────────────
// Redirects to /login if the user is not logged in
function ProtectedRoute({ children }) {
  const { isLoggedIn, loading } = useAuth()
  if (loading) return null
  return isLoggedIn ? children : <Navigate to="/login" />
}

function AppRoutes() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Public routes */}
        <Route path="/"          element={<Pets />} />
        <Route path="/login"     element={<Login />} />
        <Route path="/register"  element={<Register />} />

        {/* Protected routes — require login */}
        <Route path="/add-pet"   element={<ProtectedRoute><AddPet /></ProtectedRoute>} />
        <Route path="/favorites" element={<ProtectedRoute><Favorites /></ProtectedRoute>} />

        {/* Catch-all redirect */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
