// =============================================
// src/pages/AddPet.jsx
// =============================================
// Form to add a new pet. Protected — login required.

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'

const PET_TYPES = ['dog', 'cat', 'bird', 'rabbit', 'hamster', 'other']

export default function AddPet() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '', type: 'dog', age: '', description: '', imageUrl: '',
  })
  const [error, setError]     = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)
    try {
      await api.post('/pets', form)
      setSuccess('🎉 Pet listed successfully!')
      // Redirect to browse page after 1.5 seconds
      setTimeout(() => navigate('/'), 1500)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add pet.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container page">
      <div className="form-card" style={{ maxWidth: 560 }}>
        <h2 className="form-title">List a Pet</h2>
        <p className="form-subtitle">Help a pet find their forever home</p>

        {error   && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Pet Name</label>
            <input
              className="form-input"
              type="text"
              name="name"
              placeholder="e.g. Buddy"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Type + Age side by side */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div className="form-group">
              <label className="form-label">Type</label>
              <select
                className="form-select"
                name="type"
                value={form.type}
                onChange={handleChange}
              >
                {PET_TYPES.map(t => (
                  <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Age (years)</label>
              <input
                className="form-input"
                type="number"
                name="age"
                placeholder="e.g. 2"
                value={form.age}
                onChange={handleChange}
                required
                min="0"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Description</label>
            <textarea
              className="form-textarea"
              name="description"
              placeholder="Tell us about this pet's personality, habits, and needs..."
              value={form.description}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Image URL <span style={{ fontWeight: 400, color: '#7A7A7A' }}>(optional)</span></label>
            <input
              className="form-input"
              type="url"
              name="imageUrl"
              placeholder="https://example.com/pet-photo.jpg"
              value={form.imageUrl}
              onChange={handleChange}
            />
          </div>

          <div style={{ display: 'flex', gap: 12 }}>
            <button type="submit" className="btn btn-primary btn-full" disabled={loading}>
              {loading ? 'Adding...' : '+ Add Pet'}
            </button>
            <button type="button" className="btn btn-ghost" onClick={() => navigate('/')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
