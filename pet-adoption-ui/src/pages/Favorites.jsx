// =============================================
// src/pages/Favorites.jsx
// =============================================
// Shows all pets the logged-in user has saved.

import { useState, useEffect } from 'react'
import api from '../api/axios'
import PetCard from '../components/PetCard'

export default function Favorites() {
  const [favorites, setFavorites] = useState([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState('')

  const fetchFavorites = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await api.get('/favorites')
      setFavorites(res.data.data)
    } catch {
      setError('Failed to load favorites.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchFavorites() }, [])

  return (
    <div className="container page">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Favorites ❤️</h1>
          <p className="page-subtitle">Pets you've saved for later</p>
        </div>
      </div>

      {error   && <div className="alert alert-error">{error}</div>}
      {loading && <div className="loading">Loading favorites...</div>}

      {!loading && !error && favorites.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">🤍</div>
          <h3 className="empty-state-title">No favorites yet</h3>
          <p>Browse pets and tap 🤍 to save them here.</p>
        </div>
      )}

      {!loading && !error && (
        <div className="pet-grid">
          {favorites.map(fav => (
            <PetCard key={fav._id} pet={fav.pet} onRefresh={fetchFavorites} />
          ))}
        </div>
      )}
    </div>
  )
}
