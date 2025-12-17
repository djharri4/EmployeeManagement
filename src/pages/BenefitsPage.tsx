import { useEffect, useState } from 'react'
import { useBenefitsStore } from '../store/benefitsStore'
import { useAuthStore } from '../store/authStore'
import { Plus, Trash2, Edit } from 'lucide-react'
import { BenefitType, ContributionMode } from '../types'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import toast from 'react-hot-toast'

const benefitSchema = z.object({
  type: z.nativeEnum(BenefitType),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  employeeContribution: z.number().min(0),
  employerContribution: z.number().min(0),
  contributionMode: z.nativeEnum(ContributionMode),
})

type BenefitForm = z.infer<typeof benefitSchema>

export default function BenefitsPage() {
  const { plans, fetchPlans, createPlan, deletePlan, isLoading } = useBenefitsStore()
  const { user } = useAuthStore()
  const [showForm, setShowForm] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BenefitForm>({
    resolver: zodResolver(benefitSchema),
    defaultValues: {
      contributionMode: ContributionMode.FLAT,
    },
  })

  useEffect(() => {
    if (user?.orgId) {
      fetchPlans(user.orgId)
    }
  }, [fetchPlans, user?.orgId])

  const onSubmit = async (data: BenefitForm) => {
    if (!user?.orgId) return

    try {
      await createPlan({
        ...data,
        orgId: user.orgId,
      })
      reset()
      setShowForm(false)
    } catch (error) {
      // Error handled by store
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Benefits Plans</h1>
          <p className="text-gray-600 mt-1">Manage employee benefit plans</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn btn-primary flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Create Plan
        </button>
      </div>

      {showForm && (
        <div className="card mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Create Benefit Plan</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Type *</label>
                <select {...register('type')} className="input">
                  <option value={BenefitType.HEALTH}>Health</option>
                  <option value={BenefitType.DENTAL}>Dental</option>
                  <option value={BenefitType.VISION}>Vision</option>
                  <option value={BenefitType.RETIREMENT}>Retirement</option>
                  <option value={BenefitType.MISC}>Miscellaneous</option>
                </select>
                {errors.type && (
                  <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
                )}
              </div>

              <div>
                <label className="label">Name *</label>
                <input
                  type="text"
                  {...register('name')}
                  className="input"
                  placeholder="Premium Health Plan"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>
            </div>

            <div>
              <label className="label">Contribution Mode *</label>
              <select {...register('contributionMode')} className="input">
                <option value={ContributionMode.FLAT}>Flat Amount</option>
                <option value={ContributionMode.PERCENTAGE}>Percentage</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Employee Contribution *</label>
                <input
                  type="number"
                  step="0.01"
                  {...register('employeeContribution', { valueAsNumber: true })}
                  className="input"
                  placeholder="0.00"
                />
                {errors.employeeContribution && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.employeeContribution.message}
                  </p>
                )}
              </div>

              <div>
                <label className="label">Employer Contribution *</label>
                <input
                  type="number"
                  step="0.01"
                  {...register('employerContribution', { valueAsNumber: true })}
                  className="input"
                  placeholder="0.00"
                />
                {errors.employerContribution && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.employerContribution.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              <button type="submit" className="btn btn-primary">
                Create Plan
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false)
                  reset()
                }}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="card">
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading benefit plans...</p>
          </div>
        ) : plans.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 mb-4">No benefit plans created yet</p>
            <button onClick={() => setShowForm(true)} className="btn btn-primary">
              Create Your First Plan
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {plans.map((plan) => (
              <div key={plan.id} className="p-4 border border-gray-200 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{plan.type}</p>
                    <p className="text-sm text-gray-500 mt-2">
                      Mode: {plan.contributionMode}
                    </p>
                  </div>
                  <div className="text-right">
                    <div className="mb-2">
                      <p className="text-sm text-gray-600">Employee</p>
                      <p className="font-medium">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: 'USD',
                        }).format(plan.employeeContribution)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Employer</p>
                      <p className="font-medium">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: 'USD',
                        }).format(plan.employerContribution)}
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600">
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={async () => {
                        if (confirm('Are you sure you want to delete this plan?')) {
                          await deletePlan(plan.id)
                        }
                      }}
                      className="p-2 text-gray-400 hover:text-red-600"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

