'use client'

import { useActionState } from 'react'

import { createDivisionAction, type CreateDivisionState } from './actions'

export default function CreateDivisionForm() {
  async function handleSubmit(
    prevState: CreateDivisionState,
    formData: FormData
  ): Promise<CreateDivisionState> {
    return createDivisionAction(prevState, formData)
  }

  const [state, formAction] = useActionState(handleSubmit, {})

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Tambah Divisi</h3>

      {state.success && (
        <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded">
          Divisi berhasil ditambahkan
        </div>
      )}

      {state.error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {state.error}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nama Divisi <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="name"
            required
            placeholder="Contoh: Divisi Hukum"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Tambah Divisi
        </button>
      </form>
    </div>
  )
}
