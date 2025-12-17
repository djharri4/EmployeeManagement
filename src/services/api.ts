import axios from 'axios'
import type {
  Organization,
  Employee,
  BenefitPlan,
  PayRecord,
  PayPreview,
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  CreateEmployeeRequest,
  UpdateEmployeeRequest,
  CreateBenefitPlanRequest,
  PayRunRequest,
} from '../types'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('accessToken')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API
export const authApi = {
  login: (data: LoginRequest) => api.post<AuthResponse>('/auth/login', data),
  register: (data: RegisterRequest) => api.post<AuthResponse>('/auth/register', data),
}

// Organization API
export const orgApi = {
  get: () => api.get<Organization>('/org'),
  create: (data: Partial<Organization>) => api.post<Organization>('/org', data),
  update: (data: Partial<Organization>) => api.put<Organization>('/org', data),
}

// Employee API
export const employeeApi = {
  getAll: (orgId: string) => api.get<Employee[]>(`/employees?orgId=${orgId}`),
  get: (id: string) => api.get<Employee>(`/employees/${id}`),
  create: (data: CreateEmployeeRequest) => api.post<Employee>('/employees', data),
  update: (id: string, data: UpdateEmployeeRequest) => api.put<Employee>(`/employees/${id}`, data),
  delete: (id: string) => api.delete(`/employees/${id}`),
}

// Benefits API
export const benefitsApi = {
  getAll: (orgId: string) => api.get<BenefitPlan[]>(`/benefits?orgId=${orgId}`),
  get: (id: string) => api.get<BenefitPlan>(`/benefits/${id}`),
  create: (data: CreateBenefitPlanRequest) => api.post<BenefitPlan>('/benefits', data),
  update: (id: string, data: Partial<BenefitPlan>) => api.put<BenefitPlan>(`/benefits/${id}`, data),
  delete: (id: string) => api.delete(`/benefits/${id}`),
}

// Pay API
export const payApi = {
  preview: (data: PayRunRequest) => api.post<PayPreview[]>('/pay/preview', data),
  markPaid: (data: PayRunRequest) => api.post<PayRecord[]>('/pay/mark-paid', data),
  getHistory: (orgId: string, employeeId?: string) => {
    const params = new URLSearchParams({ orgId })
    if (employeeId) params.append('employeeId', employeeId)
    return api.get<PayRecord[]>(`/pay/history?${params.toString()}`)
  },
}

export default api

