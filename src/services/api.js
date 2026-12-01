// services/api.js — Axios instance + all API calls
// VITE_API_URL is set to the deployed Render backend URL in production.
// In development, create a .env file with: VITE_API_URL=http://localhost:5000/api

import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

// Create a configured axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
})

// Request interceptor: attach JWT token to every request automatically
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('foodiehub_token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor: handle 401 (token expired) globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Auto-logout if token is invalid
      localStorage.removeItem('foodiehub_token')
      localStorage.removeItem('foodiehub_user')
    }
    return Promise.reject(error)
  }
)

// ─── Auth APIs ────────────────────────────────────────────────────────────────
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login:    (data) => api.post('/auth/login', data),
  getMe:    ()     => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data)
}

// ─── Food APIs ────────────────────────────────────────────────────────────────
export const foodAPI = {
  getAll:    (params) => api.get('/foods', { params }),
  getById:   (id)     => api.get(`/foods/${id}`),
  create:    (data)   => api.post('/foods', data),
  update:    (id, data) => api.put(`/foods/${id}`, data),
  delete:    (id)     => api.delete(`/foods/${id}`)
}

// ─── Order APIs ───────────────────────────────────────────────────────────────
export const orderAPI = {
  place:        (data) => api.post('/orders', data),
  getMyOrders:  ()     => api.get('/orders/my-orders'),
  getAll:       ()     => api.get('/orders'),
  getById:      (id)   => api.get(`/orders/${id}`),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status })
}

// ─── Admin APIs ───────────────────────────────────────────────────────────────
export const adminAPI = {
  getDashboard: () => api.get('/admin/dashboard')
}

export default api
