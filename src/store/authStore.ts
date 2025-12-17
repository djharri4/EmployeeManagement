import { create } from 'zustand'
import type { User } from '../types'
import { authApi } from '../services/api'
import toast from 'react-hot-toast'

interface AuthState {
  user: User | null
  accessToken: string | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string) => Promise<void>
  logout: () => void
  setUser: (user: User) => void
  init: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: (() => {
    const stored = localStorage.getItem('auth-user')
    return stored ? JSON.parse(stored) : null
  })(),
  accessToken: localStorage.getItem('accessToken'),
  isAuthenticated: !!localStorage.getItem('accessToken'),
  login: async (email: string, password: string) => {
    try {
      const response = await authApi.login({ email, password })
      const { accessToken, user } = response.data
      localStorage.setItem('accessToken', accessToken)
      localStorage.setItem('auth-user', JSON.stringify(user))
      set({ user, accessToken, isAuthenticated: true })
      toast.success('Login successful!')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Login failed')
      throw error
    }
  },
  register: async (email: string, password: string, name: string) => {
    try {
      const response = await authApi.register({ email, password, name })
      const { accessToken, user } = response.data
      localStorage.setItem('accessToken', accessToken)
      localStorage.setItem('auth-user', JSON.stringify(user))
      set({ user, accessToken, isAuthenticated: true })
      toast.success('Registration successful!')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Registration failed')
      throw error
    }
  },
  logout: () => {
    localStorage.removeItem('accessToken')
    localStorage.removeItem('auth-user')
    set({ user: null, accessToken: null, isAuthenticated: false })
    toast.success('Logged out successfully')
  },
  setUser: (user: User) => {
    localStorage.setItem('auth-user', JSON.stringify(user))
    set({ user })
  },
  init: () => {
    const token = localStorage.getItem('accessToken')
    const userStr = localStorage.getItem('auth-user')
    if (token && userStr) {
      set({
        accessToken: token,
        user: JSON.parse(userStr),
        isAuthenticated: true,
      })
    }
  },
}))

