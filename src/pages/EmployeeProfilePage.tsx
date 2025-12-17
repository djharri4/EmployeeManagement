import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useEmployeeStore } from '../store/employeeStore'
import { useBenefitsStore } from '../store/benefitsStore'
import { useAuthStore } from '../store/authStore'
import { Edit, Trash2 } from 'lucide-react'

export default function EmployeeProfilePage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { selectedEmployee, fetchEmployee, updateEmployee, deleteEmployee, isLoading } =
    useEmployeeStore()
  const { plans, fetchPlans } = useBenefitsStore()
  const { user } = useAuthStore()
  const [activeTab, setActiveTab] = useState<'overview' | 'pay' | 'benefits' | 'history'>(
    'overview'
  )

  useEffect(() => {
    if (id) {
      fetchEmployee(id)
    }
    if (user?.orgId) {
      fetchPlans(user.orgId)
    }
  }, [id, fetchEmployee, fetchPlans, user?.orgId])

  if (isLoading || !selectedEmployee) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Loading employee...</p>
      </div>
    )
  }

  const assignedBenefits = selectedEmployee.benefitsAssignments
    .map((assignment) => {
      const plan = plans.find((p) => p.id === assignment.benefitPlanId)
      return plan ? { plan, assignment } : null
    })
    .filter(Boolean)

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {selectedEmployee.firstName} {selectedEmployee.lastName}
          </h1>
          <p className="text-gray-600 mt-1">{selectedEmployee.title}</p>
        </div>
        <div className="flex gap-2">
          <button className="btn btn-secondary flex items-center gap-2">
            <Edit className="w-4 h-4" />
            Edit
          </button>
          <button
            onClick={async () => {
              if (confirm('Are you sure you want to delete this employee?')) {
                await deleteEmployee(selectedEmployee.id)
                navigate('/employees')
              }
            }}
            className="btn btn-danger flex items-center gap-2"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 mb-6">
        <nav className="flex gap-6">
          {(['overview', 'pay', 'benefits', 'history'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`pb-4 px-1 font-medium text-sm border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="card">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium">{selectedEmployee.email}</p>
                </div>
                {selectedEmployee.phone && (
                  <div>
                    <p className="text-sm text-gray-600">Phone</p>
                    <p className="font-medium">{selectedEmployee.phone}</p>
                  </div>
                )}
                <div>
                  <p className="text-sm text-gray-600">Start Date</p>
                  <p className="font-medium">
                    {new Date(selectedEmployee.startDate).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="font-medium">{selectedEmployee.status}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Work Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Department</p>
                  <p className="font-medium">{selectedEmployee.department}</p>
                </div>
                {selectedEmployee.manager && (
                  <div>
                    <p className="text-sm text-gray-600">Manager</p>
                    <p className="font-medium">{selectedEmployee.manager}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pay' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Pay Information</h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Pay Type</p>
                  <p className="font-medium">{selectedEmployee.payType}</p>
                </div>
                {selectedEmployee.payType === 'SALARY' && selectedEmployee.annualSalary && (
                  <div>
                    <p className="text-sm text-gray-600">Annual Salary</p>
                    <p className="font-medium">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                      }).format(selectedEmployee.annualSalary)}
                    </p>
                  </div>
                )}
                {selectedEmployee.payType === 'HOURLY' && selectedEmployee.hourlyRate && (
                  <div>
                    <p className="text-sm text-gray-600">Hourly Rate</p>
                    <p className="font-medium">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                      }).format(selectedEmployee.hourlyRate)}
                    </p>
                  </div>
                )}
                {selectedEmployee.payCycleOverride && (
                  <div>
                    <p className="text-sm text-gray-600">Pay Cycle Override</p>
                    <p className="font-medium">{selectedEmployee.payCycleOverride}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'benefits' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Assigned Benefits</h2>
            {assignedBenefits.length === 0 ? (
              <p className="text-gray-500">No benefits assigned</p>
            ) : (
              <div className="space-y-4">
                {assignedBenefits.map(({ plan, assignment }) => (
                  <div key={plan.id} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-medium text-gray-900">{plan.name}</h3>
                        <p className="text-sm text-gray-600">{plan.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Employee Contribution</p>
                        <p className="font-medium">
                          {new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: 'USD',
                          }).format(assignment.employeeContribution)}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">Employer Contribution</p>
                        <p className="font-medium">
                          {new Intl.NumberFormat('en-US', {
                            style: 'currency',
                            currency: 'USD',
                          }).format(assignment.employerContribution)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'history' && (
          <div>
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Pay History</h2>
            <p className="text-gray-500">No pay history available</p>
          </div>
        )}
      </div>
    </div>
  )
}

