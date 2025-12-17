import { create } from 'zustand'
import type { Organization } from '../types'
import { orgApi } from '../services/api'
import { useAuthStore } from './authStore'
import toast from 'react-hot-toast'

interface OrganizationState {
  organization: Organization | null
  isLoading: boolean
  fetchOrganization: () => Promise<void>
  createOrganization: (data: Partial<Organization>) => Promise<void>
  updateOrganization: (data: Partial<Organization>) => Promise<void>
}

export const useOrganizationStore = create<OrganizationState>((set, get) => ({
  organization: null,
  isLoading: false,
  fetchOrganization: async () => {
    set({ isLoading: true })
    try {
      const response = await orgApi.get()
      set({ organization: response.data, isLoading: false })
    } catch (error: any) {
      set({ isLoading: false })
      if (error.response?.status !== 404) {
        toast.error('Failed to load organization')
      }
    }
  },
  createOrganization: async (data: Partial<Organization>) => {
    try {
      const response = await orgApi.create(data)
      set({ organization: response.data })
      // Update user's orgId in auth store
      const { user, setUser } = useAuthStore.getState()
      if (user && response.data.id) {
        const updatedUser = { ...user, orgId: response.data.id }
        setUser(updatedUser)
      }
      toast.success('Organization created successfully!')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create organization')
      throw error
    }
  },
  updateOrganization: async (data: Partial<Organization>) => {
    try {
      const response = await orgApi.update(data)
      set({ organization: response.data })
      toast.success('Organization updated successfully!')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update organization')
      throw error
    }
  },
}))

