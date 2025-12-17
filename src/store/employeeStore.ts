import { create } from 'zustand'
import type { Employee } from '../types'
import { employeeApi } from '../services/api'
import toast from 'react-hot-toast'

interface EmployeeState {
  employees: Employee[]
  selectedEmployee: Employee | null
  isLoading: boolean
  fetchEmployees: (orgId: string) => Promise<void>
  fetchEmployee: (id: string) => Promise<void>
  createEmployee: (data: any) => Promise<Employee>
  updateEmployee: (id: string, data: any) => Promise<void>
  deleteEmployee: (id: string) => Promise<void>
  setSelectedEmployee: (employee: Employee | null) => void
}

export const useEmployeeStore = create<EmployeeState>((set, get) => ({
  employees: [],
  selectedEmployee: null,
  isLoading: false,
  fetchEmployees: async (orgId: string) => {
    set({ isLoading: true })
    try {
      const response = await employeeApi.getAll(orgId)
      set({ employees: response.data, isLoading: false })
    } catch (error: any) {
      set({ isLoading: false })
      toast.error('Failed to load employees')
    }
  },
  fetchEmployee: async (id: string) => {
    set({ isLoading: true })
    try {
      const response = await employeeApi.get(id)
      set({ selectedEmployee: response.data, isLoading: false })
    } catch (error: any) {
      set({ isLoading: false })
      toast.error('Failed to load employee')
    }
  },
  createEmployee: async (data: any) => {
    try {
      const response = await employeeApi.create(data)
      set((state) => ({ employees: [...state.employees, response.data] }))
      toast.success('Employee created successfully!')
      return response.data
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to create employee')
      throw error
    }
  },
  updateEmployee: async (id: string, data: any) => {
    try {
      const response = await employeeApi.update(id, data)
      set((state) => ({
        employees: state.employees.map((e) => (e.id === id ? response.data : e)),
        selectedEmployee: state.selectedEmployee?.id === id ? response.data : state.selectedEmployee,
      }))
      toast.success('Employee updated successfully!')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to update employee')
      throw error
    }
  },
  deleteEmployee: async (id: string) => {
    try {
      await employeeApi.delete(id)
      set((state) => ({
        employees: state.employees.filter((e) => e.id !== id),
        selectedEmployee: state.selectedEmployee?.id === id ? null : state.selectedEmployee,
      }))
      toast.success('Employee deleted successfully!')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete employee')
      throw error
    }
  },
  setSelectedEmployee: (employee: Employee | null) => set({ selectedEmployee: employee }),
}))

