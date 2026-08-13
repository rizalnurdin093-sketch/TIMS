'use client'

import { updateApplicationStatus } from '../actions'
import { useActionState } from 'react'
import { useState } from 'react'

const applicationStatuses = [
  'PENGAJUAN_BARU',
  'MENUNGGU_PERSETUJUAN_DIVISI',
  'DISETUJUI',
  'DITOLAK',
  'SURAT_PERSETUJUAN_DITERBITKAN',
  'SURAT_PENOLAKAN_DITERBITKAN',
  'SEDANG_MAGANG',
  'SEDANG_PENELITIAN',
  'SELESAI_MAGANG',
  'SELESAI_PENELITIAN',
]

interface UpdateStatusFormProps {
  applicationId: string
  currentStatus: string
}

export default function UpdateStatusForm({
  applicationId,
  currentStatus,
}: UpdateStatusFormProps) {
  const [notes, setNotes] = useState('')
  const [selectedStatus, setSelectedStatus] = useState(currentStatus)

  async function handleSubmit(
    prevState: { success?: string; error?: string } | null,
    formData: FormData
  ) {
    void prevState

    const newStatus = formData.get('status') as string
    const notes = formData.get('notes') as string

    const result = await updateApplicationStatus(applicationId, newStatus, notes)
    
    if (result.success) {
      setNotes('')
      return { success: 'Status berhasil diperbarui' }
    }
    
    return { error: result.error || 'Gagal memperbarui status' }
  }

  const [state, formAction] = useActionState(handleSubmit, null)
  const formState = state as { success?: string; error?: string } | null

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Update Status</h3>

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
            Status Baru
          </label>
          <select
            name="status"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            {applicationStatuses.map((status) => (
              <option key={status} value={status}>
                {status.replace(/_/g, ' ')}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Catatan (Opsional)
          </label>
          <textarea
            name="notes"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Tambahkan catatan untuk perubahan status ini..."
          />
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Update Status
        </button>
      </form>
    </div>
  )
}
