import { useState, useEffect } from 'react'
import { useEmployeeStore } from '../store/employeeStore'
import { useAuthStore } from '../store/authStore'
import { payApi } from '../services/api'
import { format } from 'date-fns'
import toast from 'react-hot-toast'
import type { PayPreview } from '../types'

export default function PayRunPage() {
  const { employees, fetchEmployees } = useEmployeeStore()
  const { user } = useAuthStore()
  const [periodStart, setPeriodStart] = useState('')
  const [periodEnd, setPeriodEnd] = useState('')
  const [preview, setPreview] = useState<PayPreview[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isMarkingPaid, setIsMarkingPaid] = useState(false)

  useEffect(() => {
    if (user?.orgId) {
      fetchEmployees(user.orgId)
    }
  }, [fetchEmployees, user?.orgId])

  // Set default dates (bi-weekly period)
  useEffect(() => {
    const today = new Date()
    const start = new Date(today)
    start.setDate(today.getDate() - 14)
    setPeriodStart(format(start, 'yyyy-MM-dd'))
    setPeriodEnd(format(today, 'yyyy-MM-dd'))
  }, [])

  const handlePreview = async () => {
    if (!user?.orgId || !periodStart || !periodEnd) {
      toast.error('Please select a pay period')
      return
    }

    setIsLoading(true)
    try {
      const response = await payApi.preview({
        orgId: user.orgId,
        periodStart,
        periodEnd,
      })
      setPreview(response.data)
      toast.success('Pay preview generated')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to generate preview')
    } finally {
      setIsLoading(false)
    }
  }

  const handleMarkPaid = async () => {
    if (!user?.orgId || !periodStart || !periodEnd || preview.length === 0) {
      return
    }

    setIsMarkingPaid(true)
    try {
      await payApi.markPaid({
        orgId: user.orgId,
        periodStart,
        periodEnd,
      })
      toast.success('Payroll marked as paid!')
      setPreview([])
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to mark as paid')
    } finally {
      setIsMarkingPaid(false)
    }
  }

  const totalGross = preview.reduce((sum, p) => sum + p.gross, 0)
  const totalDeductions = preview.reduce((sum, p) => sum + p.deductions, 0)
  const totalEmployerContributions = preview.reduce(
    (sum, p) => sum + p.employerContributions,
    0
  )
  const totalNet = preview.reduce((sum, p) => sum + p.net, 0)

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Pay Run</h1>
        <p className="text-gray-600 mt-1">Preview and process payroll</p>
      </div>

      <div className="card mb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Pay Period</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Period Start</label>
            <input
              type="date"
              value={periodStart}
              onChange={(e) => setPeriodStart(e.target.value)}
              className="input"
            />
          </div>
          <div>
            <label className="label">Period End</label>
            <input
              type="date"
              value={periodEnd}
              onChange={(e) => setPeriodEnd(e.target.value)}
              className="input"
            />
          </div>
        </div>
        <button
          onClick={handlePreview}
          disabled={isLoading}
          className="btn btn-primary mt-4"
        >
          {isLoading ? 'Generating Preview...' : 'Generate Preview'}
        </button>
      </div>

      {preview.length > 0 && (
        <>
          <div className="card mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Pay Preview</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-700">Employee</th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-700">Gross</th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-700">
                      Deductions
                    </th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-700">
                      Employer Contrib.
                    </th>
                    <th className="text-right py-3 px-4 font-semibold text-gray-700">Net</th>
                  </tr>
                </thead>
                <tbody>
                  {preview.map((p) => (
                    <tr key={p.employeeId} className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium">{p.employeeName}</td>
                      <td className="py-3 px-4 text-right">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: 'USD',
                        }).format(p.gross)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: 'USD',
                        }).format(p.deductions)}
                      </td>
                      <td className="py-3 px-4 text-right">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: 'USD',
                        }).format(p.employerContributions)}
                      </td>
                      <td className="py-3 px-4 text-right font-semibold">
                        {new Intl.NumberFormat('en-US', {
                          style: 'currency',
                          currency: 'USD',
                        }).format(p.net)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-gray-300 font-semibold">
                    <td className="py-3 px-4">Total</td>
                    <td className="py-3 px-4 text-right">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                      }).format(totalGross)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                      }).format(totalDeductions)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                      }).format(totalEmployerContributions)}
                    </td>
                    <td className="py-3 px-4 text-right">
                      {new Intl.NumberFormat('en-US', {
                        style: 'currency',
                        currency: 'USD',
                      }).format(totalNet)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              onClick={handleMarkPaid}
              disabled={isMarkingPaid}
              className="btn btn-primary"
            >
              {isMarkingPaid ? 'Processing...' : 'Mark as Paid'}
            </button>
          </div>
        </>
      )}
    </div>
  )
}

