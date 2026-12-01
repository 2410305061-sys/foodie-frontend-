// AuthContext.jsx — Global authentication state
// Provides user info, login/logout/register across all components via useAuth() hook

import { createContext, useContext, useState, useEffect } from 'react'
import { authAPI } from '../services/api'

const AuthContext = createContext()

export const AuthProvider = ({ children }) => {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true) // true while checking localStorage on mount

  // On app load, check if a JWT is stored and fetch the user profile
  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('foodiehub_token')
      if (token) {
        try {
          const res = await authAPI.getMe()
          setUser(res.data.user)
        } catch {
          // Token expired or invalid — clear storage
          localStorage.removeItem('foodiehub_token')
          localStorage.removeItem('foodiehub_user')
        }
      }
      setLoading(false)
    }
    initAuth()
  }, [])

  const login = async (email, password) => {
    const res = await authAPI.login({ email, password })
    const { token, user } = res.data
    localStorage.setItem('foodiehub_token', token)
    localStorage.setItem('foodiehub_user', JSON.stringify(user))
    setUser(user)
    return user
  }

  const register = async (name, email, password, phone) => {
    const res = await authAPI.register({ name, email, password, phone })
    const { token, user } = res.data
    localStorage.setItem('foodiehub_token', token)
    localStorage.setItem('foodiehub_user', JSON.stringify(user))
    setUser(user)
    return user
  }

  const logout = () => {
    localStorage.removeItem('foodiehub_token')
    localStorage.removeItem('foodiehub_user')
    setUser(null)
  }

  const updateUser = (updatedUser) => {
    setUser(updatedUser)
    localStorage.setItem('foodiehub_user', JSON.stringify(updatedUser))
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook — components import this instead of useContext(AuthContext)
export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
