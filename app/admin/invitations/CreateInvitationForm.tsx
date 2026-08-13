'use client'

import { useActionState, useState } from 'react'

import { createInvitationAction, type CreateInvitationState } from './actions'

export default function CreateInvitationForm() {
  const [copied, setCopied] = useState(false)

  async function handleSubmit(
    prevState: CreateInvitationState,
    formData: FormData
  ): Promise<CreateInvitationState> {
    return createInvitationAction(prevState, formData)
  }

  const [state, formAction] = useActionState(handleSubmit, {})

  async function copyToken(token: string) {
    try {
      await navigator.clipboard.writeText(token)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  if (state.success && state.token) {
    const applyUrl = `${window.location.origin}/apply/${state.token}`
    return (
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Tautan Undangan Berhasil Dibuat
        </h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Token
            </label>
            <div className="flex items-center space-x-2">
              <input
                readOnly
                value={state.token}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-sm"
              />
              <button
                type="button"
                onClick={() => copyToken(state.token!)}
                className="px-3 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700"
              >
                {copied ? 'Tersalin' : 'Salin'}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              URL Form Pengajuan
            </label>
            <input
              readOnly
              value={applyUrl}
              className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-sm"
            />
          </div>
          <a
            href="/admin/invitations"
            className="inline-block px-4 py-2 text-sm text-white bg-green-600 rounded-md hover:bg-green-700"
          >
            Selesai
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">
        Generate Tautan Undangan
      </h3>

      {state.error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
          {state.error}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Jenis <span className="text-red-500">*</span>
          </label>
          <select
            name="type"
            required
            defaultValue="BOTH"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="MAGANG">Magang</option>
            <option value="PENELITIAN">Penelitian</option>
            <option value="BOTH">Magang / Penelitian</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Maksimal Penggunaan <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            name="maxUses"
            min={1}
            defaultValue={1}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Berlaku Hingga (Opsional)
          </label>
          <input
            type="date"
            name="expiresAt"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <button
          type="submit"
          className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Generate Token
        </button>
      </form>
    </div>
  )
}
