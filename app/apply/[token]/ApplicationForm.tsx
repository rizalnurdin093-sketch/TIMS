'use client'

import { FormEvent, useState } from 'react'

interface ApplicationFormProps {
  token: string
  allowedType: string
}

export default function ApplicationForm({ token, allowedType }: ApplicationFormProps) {
  const [type, setType] = useState(allowedType === 'BOTH' ? 'MAGANG' : allowedType)
  const [state, setState] = useState<{
    success?: boolean
    referenceNumber?: string
    error?: string
  } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    setState(null)

    const formData = new FormData(event.currentTarget)
    const response = await fetch(`/api/apply/${token}`, {
      method: 'POST',
      body: formData,
    })
    const result = await response.json()

    if (!response.ok) {
      setState({ error: result.error || 'Gagal mengirim pengajuan' })
      setIsSubmitting(false)
      return
    }

    setState({ success: true, referenceNumber: result.referenceNumber })
    setIsSubmitting(false)
  }

  if (state?.success) {
    return (
      <div className="bg-white shadow rounded-lg p-8">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
            <span className="text-green-600 text-2xl">✓</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Pengajuan Berhasil Dikirim!
          </h2>
          <p className="text-gray-600 mb-4">
            Terima kasih telah mengajukan permohonan. Kami akan meninjau pengajuan Anda.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 mb-2">Nomor Referensi Anda:</p>
            <p className="text-xl font-bold text-blue-600">{state.referenceNumber}</p>
            <p className="text-xs text-gray-500 mt-2">
              Simpan nomor referensi ini untuk keperluan tracking
            </p>
          </div>
          <p className="text-sm text-gray-500">
            Tim HC kami akan menghubungi Anda melalui email yang terdaftar.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white shadow rounded-lg p-8">
      <form onSubmit={handleSubmit} className="space-y-6">
        {state?.error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
            {state.error}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Jenis Pengajuan <span className="text-red-500">*</span>
          </label>
          {allowedType === 'BOTH' ? (
            <select
              name="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              required
            >
              <option value="MAGANG">Magang</option>
              <option value="PENELITIAN">Penelitian</option>
            </select>
          ) : (
            <>
              <input type="hidden" name="type" value={allowedType} />
              <p className="text-sm text-gray-600 bg-gray-50 px-3 py-2 rounded border border-gray-300">
                {allowedType}
              </p>
            </>
          )}
        </div>

        <div>
          <label htmlFor="studentName" className="block text-sm font-medium text-gray-700 mb-2">
            Nama Lengkap <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="studentName"
            name="studentName"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Masukkan nama lengkap"
          />
        </div>

        <div>
          <label htmlFor="nim" className="block text-sm font-medium text-gray-700 mb-2">
            NIM <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="nim"
            name="nim"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Masukkan NIM"
          />
        </div>

        <div>
          <label htmlFor="institution" className="block text-sm font-medium text-gray-700 mb-2">
            Asal Institusi/Universitas <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="institution"
            name="institution"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Contoh: Universitas Indonesia"
          />
        </div>

        <div>
          <label htmlFor="studyProgram" className="block text-sm font-medium text-gray-700 mb-2">
            Jurusan/Program Studi <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="studyProgram"
            name="studyProgram"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Contoh: Teknik Informatika"
          />
        </div>

        {type === 'PENELITIAN' && (
          <div>
            <label htmlFor="researchTitle" className="block text-sm font-medium text-gray-700 mb-2">
              Judul Penelitian <span className="text-red-500">*</span>
            </label>
            <textarea
              id="researchTitle"
              name="researchTitle"
              rows={3}
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              placeholder="Masukkan judul penelitian"
            />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
              Tanggal Mulai <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="startDate"
              name="startDate"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-2">
              Tanggal Selesai <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="endDate"
              name="endDate"
              required
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label htmlFor="contactNumber" className="block text-sm font-medium text-gray-700 mb-2">
            Nomor Kontak <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            id="contactNumber"
            name="contactNumber"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Contoh: 08123456789"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="contoh@email.com"
          />
        </div>

        <div className="border-t border-gray-200 pt-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Upload Berkas PDF</h3>
          <p className="text-sm text-gray-600 mb-4">
            File wajib berupa PDF dengan ukuran maksimal 10 MB per file.
          </p>

          <div className="space-y-4">
            <div>
              <label htmlFor="suratPengantar" className="block text-sm font-medium text-gray-700 mb-2">
                Surat Pengantar dari Kampus <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                id="suratPengantar"
                name="suratPengantar"
                accept="application/pdf,.pdf"
                required
                className="w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>

            <div>
              <label htmlFor="proposal" className="block text-sm font-medium text-gray-700 mb-2">
                Proposal <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                id="proposal"
                name="proposal"
                accept="application/pdf,.pdf"
                required
                className="w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>

            <div>
              <label htmlFor="cv" className="block text-sm font-medium text-gray-700 mb-2">
                CV <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                id="cv"
                name="cv"
                accept="application/pdf,.pdf"
                required
                className="w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>

            <div>
              <label htmlFor="suratSehat" className="block text-sm font-medium text-gray-700 mb-2">
                Surat Keterangan Sehat <span className="text-gray-400">(Opsional)</span>
              </label>
              <input
                type="file"
                id="suratSehat"
                name="suratSehat"
                accept="application/pdf,.pdf"
                className="w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              />
            </div>
          </div>
        </div>

        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>Catatan:</strong> Pastikan semua data dan berkas yang Anda masukkan sudah benar. 
            Setelah submit, Anda akan menerima nomor referensi pengajuan.
          </p>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? 'Mengirim...' : 'Kirim Pengajuan'}
        </button>
      </form>
    </div>
  )
}
