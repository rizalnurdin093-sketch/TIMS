'use client'

import { useState } from 'react'

interface GenerateDocumentFormProps {
  applicationId: string
  applicationType: string
}

const ALL_TEMPLATES = [
  { type: 'SURAT_PERSETUJUAN_MAGANG', name: 'Surat Persetujuan Magang', kind: 'MAGANG' },
  { type: 'SURAT_PENOLAKAN_MAGANG', name: 'Surat Penolakan Magang', kind: 'MAGANG' },
  { type: 'SERTIFIKAT_SELESAI_MAGANG', name: 'Sertifikat Selesai Magang', kind: 'MAGANG' },
  { type: 'SURAT_PERSETUJUAN_PENELITIAN', name: 'Surat Persetujuan Penelitian', kind: 'PENELITIAN' },
  { type: 'SURAT_PENOLAKAN_PENELITIAN', name: 'Surat Penolakan Penelitian', kind: 'PENELITIAN' },
  {
    type: 'SURAT_KETERANGAN_SELESAI_PENELITIAN',
    name: 'Surat Keterangan Selesai Penelitian',
    kind: 'PENELITIAN',
  },
]

export default function GenerateDocumentForm({
  applicationId,
  applicationType,
}: GenerateDocumentFormProps) {
  const templates = ALL_TEMPLATES.filter((t) => t.kind === applicationType)
  const [selected, setSelected] = useState(templates[0]?.type || '')

  const downloadUrl = `/api/applications/${applicationId}/document?template=${selected}`

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h3 className="text-lg font-medium text-gray-900 mb-4">Generate Dokumen</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Pilih Template
          </label>
          <select
            name="template"
            value={selected}
            onChange={(e) => setSelected(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            {templates.map((template) => (
              <option key={template.type} value={template.type}>
                {template.name}
              </option>
            ))}
          </select>
        </div>
        <a
          href={downloadUrl}
          className="block w-full text-center px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-700"
        >
          Download DOCX
        </a>
      </div>
    </div>
  )
}
