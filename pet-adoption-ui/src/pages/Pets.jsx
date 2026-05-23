// =============================================
// src/pages/Pets.jsx
// =============================================
// Main page — shows all pets with filter tabs.

import { useState, useEffect, useCallback } from 'react'
import api from '../api/axios'
import PetCard from '../components/PetCard'
import { useAuth } from '../context/AuthContext'
import { Link } from 'react-router-dom'

const FILTERS = [
  { label: 'All Pets', type: '',        adopted: '' },
  { label: '🐶 Dogs',  type: 'dog',     adopted: '' },
  { label: '🐱 Cats',  type: 'cat',     adopted: '' },
  { label: '🐦 Birds', type: 'bird',    adopted: '' },
  { label: 'Available', type: '',       adopted: 'false' },
  { label: 'Adopted',   type: '',       adopted: 'true' },
]

export default function Pets() {
  const { isLoggedIn } = useAuth()
  const [pets, setPets]         = useState([])
  const [loading, setLoading]   = useState(true)
  const [error, setError]       = useState('')
  const [activeFilter, setActiveFilter] = useState(0)

  // Fetch pets whenever the filter changes
  const fetchPets = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const { type, adopted } = FILTERS[activeFilter]
      const params = {}
      if (type)    params.type    = type
      if (adopted) params.adopted = adopted

      const res = await api.get('/pets', { params })
      setPets(res.data.data)
    } catch {
      setError('Failed to load pets. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }, [activeFilter])

  useEffect(() => { fetchPets() }, [fetchPets])

  return (
    <>
      {/* Hero banner */}
      <div className="hero">
        <h1 className="hero-title">Find Your Perfect Companion</h1>
        <p className="hero-sub">Every pet deserves a loving home. Browse our available animals and open your heart.</p>
        {isLoggedIn
          ? <Link to="/add-pet" className="btn btn-primary">+ List a Pet for Adoption</Link>
          : <Link to="/register" className="btn btn-primary">Get Started</Link>
        }
      </div>

      <div className="container page" style={{ paddingTop: 0 }}>

        {/* Filter tabs */}
        <div className="filter-bar">
          {FILTERS.map((f, i) => (
            <button
              key={i}
              className={`filter-btn ${activeFilter === i ? 'active' : ''}`}
              onClick={() => setActiveFilter(i)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Error */}
        {error && <div className="alert alert-error">{error}</div>}

        {/* Loading */}
        {loading && <div className="loading">Loading pets...</div>}

        {/* Empty state */}
        {!loading && !error && pets.length === 0 && (
          <div className="empty-state">
            <div className="empty-state-icon">🐾</div>
            <h3 className="empty-state-title">No pets found</h3>
            <p>Try a different filter or be the first to add a pet!</p>
            {isLoggedIn && <Link to="/add-pet" className="btn btn-primary">Add a Pet</Link>}
          </div>
        )}

        {/* Pet grid */}
        {!loading && !error && (
          <div className="pet-grid">
            {pets.map(pet => (
              <PetCard key={pet._id} pet={pet} onRefresh={fetchPets} />
            ))}
          </div>
        )}

      </div>
    </>
  )
}
