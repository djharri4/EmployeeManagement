import { create } from 'zustand'
import type { BenefitPlan } from '../types'
import { benefitsApi } from '../services/api'
import toast from 'react-hot-toast'

interface BenefitsState {
  plans: BenefitPlan[]
  isLoading: boolean
  fetchPlans: (orgId: string) => Promise<void>
  createPlan: (data: any) => Promise<BenefitPlan>
  updatePlan: (id: string, data: Partial<BenefitPlan>) => Promise<void>
  deletePlan: (id: string) => Promise<void>
}

export const useBenefitsStore = create<BenefitsState>((set, get) => ({
  plans: [],
  isLoading: false,
  fetchPlans: async (orgId: string) => {
    set({ isLoading: true })
    try {
      const response = await benefitsApi.getAll(orgId)
      set({ plans: response.data, isLoading: false })
    } catch (error: any) {
      set({ isLoading: false })
      toast.error('Failed to load benefit plans')
    }
  },
  createPlan: async (data: any) => {
    try {
      const response = await benefitsApi.create(data)
      set((state) => ({ plans: [...state.plans, response.data] }))
      toast.success('Benefit plan created successfully!')
      return response.data
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create benefit plan')
      throw error
    }
  },
  updatePlan: async (id: string, data: Partial<BenefitPlan>) => {
    try {
      const response = await benefitsApi.update(id, data)
      set((state) => ({
        plans: state.plans.map((p) => (p.id === id ? response.data : p)),
      }))
      toast.success('Benefit plan updated successfully!')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update benefit plan')
      throw error
    }
  },
  deletePlan: async (id: string) => {
    try {
      await benefitsApi.delete(id)
      set((state) => ({
        plans: state.plans.filter((p) => p.id !== id),
      }))
      toast.success('Benefit plan deleted successfully!')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete benefit plan')
      throw error
    }
  },
}))

