'use client'

import { updateApplicationDates } from '../actions'
import { useActionState } from 'react'

interface UpdatePeriodFormProps {
  applicationId: string
  currentStartDate: string
  currentEndDate: string
}

export default function UpdatePeriodForm({
  applicationId,
  currentStartDate,
  currentEndDate,
}: UpdatePeriodFormProps) {
  async function handleSubmit(
    prevState: { success?: string; error?: string } | null,
    formData: FormData
  ) {
    void prevState

    const startDate = formData.get('startDate') as string
    const endDate = formData.get('endDate') as string

    const result = await updateApplicationDates(applicationId, startDate, endDate)

    if (result.error) {
      return { error: result.error }
    }

    return { success: 'Periode berhasil diperbarui' }
  }

  const [state, formAction] = useActionState(handleSubmit, null)

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Update Periode</h3>

      {state?.success && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
          {state.success}
        </div>
      )}

      {state?.error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {state.error}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tanggal Mulai
          </label>
          <input
            type="date"
            name="startDate"
            defaultValue={currentStartDate}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Tanggal Selesai
          </label>
          <input
            type="date"
            name="endDate"
            defaultValue={currentEndDate}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Update Periode
        </button>
      </form>
    </div>
  )
}
