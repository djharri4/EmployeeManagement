export enum PayCycle {
  WEEKLY = 'WEEKLY',
  BIWEEKLY = 'BIWEEKLY',
  SEMI_MONTHLY = 'SEMI_MONTHLY',
  MONTHLY = 'MONTHLY',
}

export enum PayType {
  SALARY = 'SALARY',
  HOURLY = 'HOURLY',
}

export enum EmployeeStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  TERMINATED = 'TERMINATED',
}

export enum BenefitType {
  HEALTH = 'HEALTH',
  DENTAL = 'DENTAL',
  VISION = 'VISION',
  RETIREMENT = 'RETIREMENT',
  MISC = 'MISC',
}

export enum ContributionMode {
  FLAT = 'FLAT',
  PERCENTAGE = 'PERCENTAGE',
}

export enum Role {
  ORG_ADMIN = 'ORG_ADMIN',
  HR_MANAGER = 'HR_MANAGER',
  PAYROLL = 'PAYROLL',
  VIEW_ONLY = 'VIEW_ONLY',
}

export interface Organization {
  id: string
  name: string
  industry?: string
  address?: string
  payCycle: PayCycle
  currency: string
  timezone: string
  createdAt: string
}

export interface Employee {
  id: string
  orgId: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  title: string
  department: string
  manager?: string
  startDate: string
  status: EmployeeStatus
  payType: PayType
  annualSalary?: number
  hourlyRate?: number
  payCycleOverride?: PayCycle
  benefitsAssignments: BenefitAssignment[]
}

export interface BenefitPlan {
  id: string
  orgId: string
  type: BenefitType
  name: string
  employeeContribution: number
  employerContribution: number
  contributionMode: ContributionMode
  createdAt: string
}

export interface BenefitAssignment {
  benefitPlanId: string
  employeeContribution: number
  employerContribution: number
}

export interface PayRecord {
  id: string
  orgId: string
  employeeId: string
  periodStart: string
  periodEnd: string
  gross: number
  deductions: number
  employerContributions: number
  net: number
  createdAt: string
}

export interface PayPreview {
  employeeId: string
  employeeName: string
  periodStart: string
  periodEnd: string
  gross: number
  deductions: number
  employerContributions: number
  net: number
}

export interface User {
  id: string
  email: string
  role: Role
  orgId?: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  name: string
}

export interface AuthResponse {
  accessToken: string
  refreshToken?: string
  user: User
}

export interface CreateEmployeeRequest {
  orgId: string
  firstName: string
  lastName: string
  email: string
  phone?: string
  title: string
  department: string
  manager?: string
  startDate: string
  payType: PayType
  annualSalary?: number
  hourlyRate?: number
  payCycleOverride?: PayCycle
}

export interface UpdateEmployeeRequest extends Partial<CreateEmployeeRequest> {
  status?: EmployeeStatus
}

export interface CreateBenefitPlanRequest {
  orgId: string
  type: BenefitType
  name: string
  employeeContribution: number
  employerContribution: number
  contributionMode: ContributionMode
}

export interface PayRunRequest {
  orgId: string
  periodStart: string
  periodEnd: string
  employeeIds?: string[]
}

