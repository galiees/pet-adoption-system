// =============================================
// src/api/axios.js
// =============================================
// A pre-configured Axios instance that points
// to our backend API and automatically attaches
// the JWT token to every request.

import axios from 'axios'

const api = axios.create({
  // Change this if your backend runs on a different port
  baseURL: 'http://localhost:5000/api',
})

// ── Request Interceptor ─────────────────────
// This runs before EVERY request is sent.
// It reads the token from localStorage and adds
// it to the Authorization header automatically.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
