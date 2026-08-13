'use client'

import { updateApplicationDivision } from '../actions'
import { useActionState } from 'react'
import { useState } from 'react'

interface Division {
  id: string
  name: string
}

interface UpdateDivisionFormProps {
  applicationId: string
  currentDivisionId: string | null
  divisions: Division[]
}

export default function UpdateDivisionForm({
  applicationId,
  currentDivisionId,
  divisions,
}: UpdateDivisionFormProps) {
  const [selectedDivision, setSelectedDivision] = useState(currentDivisionId || '')

  async function handleSubmit(
    prevState: { success?: string; error?: string } | null,
    formData: FormData
  ) {
    void prevState

    const divisionId = formData.get('divisionId') as string

    await updateApplicationDivision(applicationId, divisionId || null)

    return { success: 'Divisi berhasil diperbarui' }
  }

  const [state, formAction] = useActionState(handleSubmit, null)
  const formState = state as { success?: string; error?: string } | null

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Update Divisi</h3>

      {formState?.success && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
          {formState.success}
        </div>
      )}

      {formState?.error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {formState.error}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Pilih Divisi
          </label>
          <select
            name="divisionId"
            value={selectedDivision}
            onChange={(e) => setSelectedDivision(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Belum ditentukan</option>
            {divisions.map((division) => (
              <option key={division.id} value={division.id}>
                {division.name}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Update Divisi
        </button>
      </form>
    </div>
  )
}
