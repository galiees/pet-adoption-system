// =============================================
// src/components/PetCard.jsx
// =============================================
// Reusable card shown in the pets list.
// Accepts props to control which actions show.

import { useState } from 'react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

// Emoji fallback based on pet type
const PET_EMOJI = {
  dog: '🐶', cat: '🐱', bird: '🐦',
  rabbit: '🐰', hamster: '🐹', other: '🐾',
}

export default function PetCard({ pet, onRefresh }) {
  const { user, isLoggedIn } = useAuth()
  const [loading, setLoading] = useState(false)
  const [favorited, setFavorited] = useState(false)

  const isOwner = isLoggedIn && user?.id === pet.owner?._id

  // ── Favorite toggle ───────────────────────
  const handleFavorite = async () => {
    if (!isLoggedIn) return alert('Please log in to save favorites!')
    try {
      const res = await api.post(`/favorites/${pet._id}`)
      setFavorited(res.data.favorited)
    } catch {
      alert('Could not update favorites.')
    }
  }

  // ── Mark as adopted ───────────────────────
  const handleAdopt = async () => {
    if (!window.confirm(`Mark ${pet.name} as adopted?`)) return
    setLoading(true)
    try {
      await api.patch(`/pets/${pet._id}/adopt`)
      onRefresh()  // tell the parent to reload the list
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update.')
    } finally {
      setLoading(false)
    }
  }

  // ── Delete ────────────────────────────────
  const handleDelete = async () => {
    if (!window.confirm(`Delete ${pet.name}? This cannot be undone.`)) return
    setLoading(true)
    try {
      await api.delete(`/pets/${pet._id}`)
      onRefresh()
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="pet-card">

      {/* Image or emoji fallback */}
      <div className="pet-card-img">
        {pet.imageUrl
          ? <img src={pet.imageUrl} alt={pet.name} onError={(e) => { e.target.style.display='none' }} />
          : PET_EMOJI[pet.type] || '🐾'
        }
      </div>

      <div className="pet-card-body">

        {/* Name + type badge */}
        <div className="pet-card-header">
          <h3 className="pet-card-name">{pet.name}</h3>
          <span className="badge badge-type">{pet.type}</span>
        </div>

        {/* Age + adoption status */}
        <div className="pet-card-meta">
          {pet.age} year{pet.age !== 1 ? 's' : ''} old &nbsp;·&nbsp;
          <span className={`badge ${pet.adopted ? 'badge-adopted' : 'badge-available'}`}>
            {pet.adopted ? 'Adopted' : 'Available'}
          </span>
        </div>

        {/* Description (2 lines max via CSS) */}
        <p className="pet-card-desc">{pet.description}</p>

        {/* Owner info */}
        <p className="owner-tag">Added by {pet.owner?.username || 'Unknown'}</p>

        {/* Action buttons */}
        <div className="pet-card-actions" style={{ marginTop: 14 }}>

          {/* Anyone can favorite */}
          <button className="fav-btn" onClick={handleFavorite} title="Save to favorites">
            {favorited ? '❤️' : '🤍'}
          </button>

          {/* Owner-only actions */}
          {isOwner && !pet.adopted && (
            <button className="btn btn-green btn-sm" onClick={handleAdopt} disabled={loading}>
              ✓ Mark Adopted
            </button>
          )}

          {isOwner && (
            <button className="btn btn-danger btn-sm" onClick={handleDelete} disabled={loading}>
              Delete
            </button>
          )}

        </div>
      </div>
    </div>
  )
}
