import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useOrganizationStore } from '../store/organizationStore'
import { useEmployeeStore } from '../store/employeeStore'
import { useAuthStore } from '../store/authStore'
import { Users, DollarSign, Heart, TrendingUp } from 'lucide-react'

export default function DashboardPage() {
  const { organization, fetchOrganization } = useOrganizationStore()
  const { employees, fetchEmployees } = useEmployeeStore()
  const { user } = useAuthStore()

  useEffect(() => {
    fetchOrganization()
    if (user?.orgId) {
      fetchEmployees(user.orgId)
    }
  }, [fetchOrganization, fetchEmployees, user?.orgId])

  const activeEmployees = employees.filter((e) => e.status === 'ACTIVE')
  const totalPayroll = activeEmployees.reduce((sum, emp) => {
    if (emp.payType === 'SALARY' && emp.annualSalary) {
      return sum + emp.annualSalary
    }
    return sum
  }, 0)

  if (!organization) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Welcome to EmployeeHub!
        </h2>
        <p className="text-gray-600 mb-6">
          Get started by setting up your organization.
        </p>
        <Link to="/organization/setup" className="btn btn-primary">
          Set Up Organization
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, {organization.name}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Employees</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {employees.length}
              </p>
            </div>
            <div className="p-3 bg-primary-100 rounded-lg">
              <Users className="w-6 h-6 text-primary-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Employees</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {activeEmployees.length}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Annual Payroll</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: organization.currency || 'USD',
                }).format(totalPayroll)}
              </p>
            </div>
            <div className="p-3 bg-blue-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">Pay Cycle</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {organization.payCycle}
              </p>
            </div>
            <div className="p-3 bg-purple-100 rounded-lg">
              <Heart className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link
              to="/employees"
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-primary-600" />
                <span className="font-medium">Manage Employees</span>
              </div>
            </Link>
            <Link
              to="/pay/run"
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <DollarSign className="w-5 h-5 text-primary-600" />
                <span className="font-medium">Run Payroll</span>
              </div>
            </Link>
            <Link
              to="/benefits"
              className="block p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Heart className="w-5 h-5 text-primary-600" />
                <span className="font-medium">Manage Benefits</span>
              </div>
            </Link>
          </div>
        </div>

        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">
            Recent Activity
          </h2>
          <p className="text-gray-500 text-sm">No recent activity</p>
        </div>
      </div>
    </div>
  )
}

