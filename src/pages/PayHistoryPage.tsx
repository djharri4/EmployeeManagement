import { useEffect, useState } from 'react'
import { useAuthStore } from '../store/authStore'
import { payApi } from '../services/api'
import toast from 'react-hot-toast'
import type { PayRecord } from '../types'

export default function PayHistoryPage() {
  const { user } = useAuthStore()
  const [history, setHistory] = useState<PayRecord[]>([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    if (user?.orgId) {
      loadHistory()
    }
  }, [user?.orgId])

  const loadHistory = async () => {
    if (!user?.orgId) return

    setIsLoading(true)
    try {
      const response = await payApi.getHistory(user.orgId)
      setHistory(response.data)
    } catch (error: any) {
      toast.error('Failed to load pay history')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Pay History</h1>
        <p className="text-gray-600 mt-1">View past payroll records</p>
      </div>

      <div className="card">
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading pay history...</p>
          </div>
        ) : history.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500">No pay history available</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Period</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Gross</th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">
                    Deductions
                  </th>
                  <th className="text-right py-3 px-4 font-semibold text-gray-700">Net</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Date Paid</th>
                </tr>
              </thead>
              <tbody>
                {history.map((record) => (
                  <tr key={record.id} className="border-b border-gray-100">
                    <td className="py-3 px-4">
                      {new Date(record.periodStart).toLocaleDateString()} -{' '}
                      {new Date(record.periodEnd).toLocaleDateString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                      }).format(record.gross)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                      }).format(record.deductions)}
                    </td>
                    <td className="py-3 px-4 text-right font-semibold">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                      }).format(record.net)}
                    </td>
                    <td className="py-3 px-4">
                      {new Date(record.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

