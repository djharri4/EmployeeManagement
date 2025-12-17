import { Link } from 'react-router-dom'
import { useOrganizationStore } from '../store/organizationStore'
import { useAuthStore } from '../store/authStore'
import { Building2, Shield, Bell } from 'lucide-react'

export default function SettingsPage() {
  const { organization } = useOrganizationStore()
  const { user } = useAuthStore()

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-600 mt-1">Manage your account and organization settings</p>
      </div>

      <div className="space-y-6">
        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <Building2 className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-gray-900">Organization</h2>
          </div>
          <p className="text-gray-600 mb-4">
            Update your organization profile and default settings.
          </p>
          <Link to="/organization/setup" className="btn btn-primary">
            Edit Organization
          </Link>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <Shield className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-gray-900">Security</h2>
          </div>
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Role: {user?.role}</p>
            <p className="text-sm text-gray-600">Email: {user?.email}</p>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-primary-600" />
            <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
          </div>
          <p className="text-gray-600">Notification settings coming soon.</p>
        </div>
      </div>
    </div>
  )
}

