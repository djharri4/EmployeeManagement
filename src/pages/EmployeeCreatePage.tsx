import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useEmployeeStore } from '../store/employeeStore'
import { useAuthStore } from '../store/authStore'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'
import { PayType, PayCycle, EmployeeStatus } from '../types'

const employeeSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  title: z.string().min(2, 'Title must be at least 2 characters'),
  department: z.string().min(2, 'Department must be at least 2 characters'),
  manager: z.string().optional(),
  startDate: z.string().min(1, 'Start date is required'),
  payType: z.nativeEnum(PayType),
  annualSalary: z.number().optional(),
  hourlyRate: z.number().optional(),
  payCycleOverride: z.nativeEnum(PayCycle).optional(),
}).refine((data) => {
  if (data.payType === PayType.SALARY) {
    return data.annualSalary !== undefined && data.annualSalary > 0
  } else {
    return data.hourlyRate !== undefined && data.hourlyRate > 0
  }
}, {
  message: 'Salary or hourly rate is required based on pay type',
  path: ['annualSalary'],
})

type EmployeeForm = z.infer<typeof employeeSchema>

export default function EmployeeCreatePage() {
  const navigate = useNavigate()
  const { createEmployee } = useEmployeeStore()
  const { user } = useAuthStore()
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<EmployeeForm>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      payType: PayType.SALARY,
      startDate: new Date().toISOString().split('T')[0],
    },
  })

  const payType = watch('payType')

  const onSubmit = async (data: EmployeeForm) => {
    if (!user?.orgId) {
      toast.error('Please set up your organization first')
      navigate('/organization/setup')
      return
    }

    setIsLoading(true)
    try {
      await createEmployee({
        ...data,
        orgId: user.orgId,
        status: EmployeeStatus.ACTIVE,
      })
      navigate('/employees')
    } catch (error: any) {
      // Error handled by store, but log for debugging
      console.error('Error creating employee:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Add Employee</h1>
        <p className="text-gray-600 mt-1">Create a new employee profile</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">First Name *</label>
                <input type="text" {...register('firstName')} className="input" />
                {errors.firstName && (
                  <p className="mt-1 text-sm text-red-600">{errors.firstName.message}</p>
                )}
              </div>
              <div>
                <label className="label">Last Name *</label>
                <input type="text" {...register('lastName')} className="input" />
                {errors.lastName && (
                  <p className="mt-1 text-sm text-red-600">{errors.lastName.message}</p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <label className="label">Email *</label>
                <input type="email" {...register('email')} className="input" />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>
              <div>
                <label className="label">Phone</label>
                <input type="tel" {...register('phone')} className="input" />
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Work Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Title *</label>
                <input type="text" {...register('title')} className="input" />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                )}
              </div>
              <div>
                <label className="label">Department *</label>
                <input type="text" {...register('department')} className="input" />
                {errors.department && (
                  <p className="mt-1 text-sm text-red-600">{errors.department.message}</p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div>
                <label className="label">Manager</label>
                <input type="text" {...register('manager')} className="input" />
              </div>
              <div>
                <label className="label">Start Date *</label>
                <input type="date" {...register('startDate')} className="input" />
                {errors.startDate && (
                  <p className="mt-1 text-sm text-red-600">{errors.startDate.message}</p>
                )}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Pay Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Pay Type *</label>
                <select {...register('payType')} className="input">
                  <option value={PayType.SALARY}>Salary</option>
                  <option value={PayType.HOURLY}>Hourly</option>
                </select>
              </div>
              {payType === PayType.SALARY ? (
                <div>
                  <label className="label">Annual Salary *</label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('annualSalary', { valueAsNumber: true })}
                    className="input"
                    placeholder="50000"
                  />
                  {errors.annualSalary && (
                    <p className="mt-1 text-sm text-red-600">{errors.annualSalary.message}</p>
                  )}
                </div>
              ) : (
                <div>
                  <label className="label">Hourly Rate *</label>
                  <input
                    type="number"
                    step="0.01"
                    {...register('hourlyRate', { valueAsNumber: true })}
                    className="input"
                    placeholder="25.00"
                  />
                  {errors.hourlyRate && (
                    <p className="mt-1 text-sm text-red-600">{errors.hourlyRate.message}</p>
                  )}
                </div>
              )}
            </div>
            <div className="mt-4">
              <label className="label">Pay Cycle Override (optional)</label>
              <select {...register('payCycleOverride')} className="input">
                <option value="">Use organization default</option>
                <option value={PayCycle.WEEKLY}>Weekly</option>
                <option value={PayCycle.BIWEEKLY}>Bi-weekly</option>
                <option value={PayCycle.SEMI_MONTHLY}>Semi-monthly</option>
                <option value={PayCycle.MONTHLY}>Monthly</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={isLoading} className="btn btn-primary">
              {isLoading ? 'Creating...' : 'Create Employee'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/employees')}
              className="btn btn-secondary"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

