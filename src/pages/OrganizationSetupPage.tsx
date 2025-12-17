import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOrganizationStore } from '../store/organizationStore'
import { useAuthStore } from '../store/authStore'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { PayCycle } from '../types'

const orgSchema = z.object({
  name: z.string().min(2, 'Organization name must be at least 2 characters'),
  industry: z.string().optional(),
  address: z.string().optional(),
  payCycle: z.nativeEnum(PayCycle),
  currency: z.string().min(3).max(3),
  timezone: z.string().default('America/New_York'),
})

type OrgForm = z.infer<typeof orgSchema>

export default function OrganizationSetupPage() {
  const navigate = useNavigate()
  const { organization, createOrganization, updateOrganization, fetchOrganization } =
    useOrganizationStore()
  const { user } = useAuthStore()
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<OrgForm>({
    resolver: zodResolver(orgSchema),
    defaultValues: {
      payCycle: PayCycle.BIWEEKLY,
      currency: 'USD',
      timezone: 'America/New_York',
    },
  })

  useEffect(() => {
    fetchOrganization()
  }, [fetchOrganization])

  useEffect(() => {
    if (organization) {
      setValue('name', organization.name)
      setValue('industry', organization.industry)
      setValue('address', organization.address)
      setValue('payCycle', organization.payCycle)
      setValue('currency', organization.currency)
      setValue('timezone', organization.timezone)
    }
  }, [organization, setValue])

  const onSubmit = async (data: OrgForm) => {
    if (!user?.id) return

    setIsLoading(true)
    try {
      if (organization) {
        await updateOrganization({ ...data, id: organization.id })
      } else {
        await createOrganization({ ...data })
      }
      navigate('/')
    } catch (error) {
      // Error handled by store
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Organization Setup</h1>
        <p className="text-gray-600 mt-1">
          {organization ? 'Update your organization details' : 'Set up your organization'}
        </p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label htmlFor="name" className="label">
              Organization Name *
            </label>
            <input
              id="name"
              type="text"
              {...register('name')}
              className="input"
              placeholder="Acme Inc."
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="industry" className="label">
              Industry
            </label>
            <input
              id="industry"
              type="text"
              {...register('industry')}
              className="input"
              placeholder="Technology"
            />
          </div>

          <div>
            <label htmlFor="address" className="label">
              Address
            </label>
            <textarea
              id="address"
              {...register('address')}
              className="input"
              rows={3}
              placeholder="123 Main St, City, State 12345"
            />
          </div>

          <div>
            <label htmlFor="payCycle" className="label">
              Default Pay Cycle *
            </label>
            <select id="payCycle" {...register('payCycle')} className="input">
              <option value={PayCycle.WEEKLY}>Weekly</option>
              <option value={PayCycle.BIWEEKLY}>Bi-weekly</option>
              <option value={PayCycle.SEMI_MONTHLY}>Semi-monthly</option>
              <option value={PayCycle.MONTHLY}>Monthly</option>
            </select>
            {errors.payCycle && (
              <p className="mt-1 text-sm text-red-600">{errors.payCycle.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="currency" className="label">
                Currency *
              </label>
              <input
                id="currency"
                type="text"
                {...register('currency')}
                className="input"
                placeholder="USD"
                maxLength={3}
              />
              {errors.currency && (
                <p className="mt-1 text-sm text-red-600">{errors.currency.message}</p>
              )}
            </div>

            <div>
              <label htmlFor="timezone" className="label">
                Timezone *
              </label>
              <select id="timezone" {...register('timezone')} className="input">
                <option value="America/New_York">Eastern Time</option>
                <option value="America/Chicago">Central Time</option>
                <option value="America/Denver">Mountain Time</option>
                <option value="America/Los_Angeles">Pacific Time</option>
              </select>
            </div>
          </div>

          <div className="flex gap-4">
            <button type="submit" disabled={isLoading} className="btn btn-primary">
              {isLoading ? 'Saving...' : organization ? 'Update' : 'Create Organization'}
            </button>
            {organization && (
              <button
                type="button"
                onClick={() => navigate('/')}
                className="btn btn-secondary"
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  )
}

