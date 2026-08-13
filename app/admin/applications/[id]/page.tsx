import { requireAuth } from '@/lib/session'
import { redirect, notFound } from 'next/navigation'
import { getApplicationById } from '@/services/application'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'
import UpdateStatusForm from './UpdateStatusForm'
import UpdateDivisionForm from './UpdateDivisionForm'
import UpdatePeriodForm from './UpdatePeriodForm'
import GenerateDocumentForm from './GenerateDocumentForm'

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default async function ApplicationDetailPage({ params }: PageProps) {
  await requireAuth().catch(() => {
    redirect('/admin/login')
  })

  const { id } = await params
  const application = await getApplicationById(id)

  if (!application) {
    notFound()
  }

  const divisions = await prisma.division.findMany({
    where: { isActive: true },
    orderBy: { name: 'asc' },
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link href="/admin" className="text-xl font-bold text-gray-900">
                Timah Internship System
              </Link>
              <Link
                href="/admin/applications"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Pengajuan
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-6">
            <Link
              href="/admin/applications"
              className="text-sm text-blue-600 hover:text-blue-800"
            >
              ← Kembali ke Daftar
            </Link>
            <h2 className="text-2xl font-bold text-gray-900 mt-2">Detail Pengajuan</h2>
            <p className="mt-1 text-sm text-gray-600">{application.referenceNumber}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Informasi Mahasiswa
                </h3>
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Jenis Pengajuan</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      <span className="inline-block px-2 py-1 rounded bg-blue-100 text-blue-800">
                        {application.type}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Status</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      <span
                        className={`inline-block px-2 py-1 rounded ${
                          application.status === 'PENGAJUAN_BARU'
                            ? 'bg-blue-100 text-blue-800'
                            : application.status === 'DISETUJUI'
                            ? 'bg-green-100 text-green-800'
                            : application.status === 'DITOLAK'
                            ? 'bg-red-100 text-red-800'
                            : application.status === 'MENUNGGU_PERSETUJUAN_DIVISI'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {application.status.replace(/_/g, ' ')}
                      </span>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Nama Lengkap</dt>
                    <dd className="mt-1 text-sm text-gray-900">{application.studentName}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">NIM</dt>
                    <dd className="mt-1 text-sm text-gray-900">{application.nim}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Institusi</dt>
                    <dd className="mt-1 text-sm text-gray-900">{application.institution}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Program Studi</dt>
                    <dd className="mt-1 text-sm text-gray-900">{application.studyProgram}</dd>
                  </div>
                  {application.researchTitle && (
                    <div className="sm:col-span-2">
                      <dt className="text-sm font-medium text-gray-500">
                        Judul Penelitian
                      </dt>
                      <dd className="mt-1 text-sm text-gray-900">
                        {application.researchTitle}
                      </dd>
                    </div>
                  )}
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Tanggal Mulai</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {new Date(application.startDate).toLocaleDateString('id-ID')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Tanggal Selesai</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {new Date(application.endDate).toLocaleDateString('id-ID')}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Nomor Kontak</dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {application.contactNumber}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Email</dt>
                    <dd className="mt-1 text-sm text-gray-900">{application.email}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">
                      Divisi Penempatan
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {application.division?.name || '-'}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">
                      Tanggal Pengajuan
                    </dt>
                    <dd className="mt-1 text-sm text-gray-900">
                      {new Date(application.createdAt).toLocaleDateString('id-ID')}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="bg-white shadow rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-medium text-gray-900">Dokumen</h3>
                  {application.documents.length > 0 && (
                    <a
                      href={`/api/applications/${application.id}/documents`}
                      className="inline-block px-3 py-1 text-sm text-white bg-green-600 rounded-md hover:bg-green-700"
                    >
                      Download Semua
                    </a>
                  )}
                </div>
                {application.documents.length === 0 ? (
                  <p className="text-sm text-gray-500">Belum ada dokumen yang di-upload</p>
                ) : (
                  <div className="space-y-3">
                    {application.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between p-3 border border-gray-200 rounded"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="text-2xl">📄</span>
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {doc.documentType.replace(/_/g, ' ')}
                            </p>
                            <p className="text-xs text-gray-500">{doc.originalName}</p>
                            <p className="text-xs text-gray-400">
                              {(doc.fileSize / 1024).toFixed(2)} KB
                            </p>
                          </div>
                        </div>
                        <a
                          href={`/api/files/${doc.storageKey}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-blue-600 hover:text-blue-800"
                        >
                          Lihat
                        </a>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="bg-white shadow rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Riwayat Perubahan Status
                </h3>
                {application.statusHistory.length === 0 ? (
                  <p className="text-sm text-gray-500">Belum ada riwayat perubahan</p>
                ) : (
                  <div className="space-y-4">
                    {application.statusHistory.map((history) => (
                      <div key={history.id} className="border-l-4 border-blue-500 pl-4">
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-sm font-medium text-gray-900">
                              {history.previousStatus
                                ? `${history.previousStatus.replace(/_/g, ' ')} → `
                                : ''}
                              {history.newStatus.replace(/_/g, ' ')}
                            </p>
                            {history.notes && (
                              <p className="text-sm text-gray-600 mt-1">{history.notes}</p>
                            )}
                            <p className="text-xs text-gray-500 mt-1">
                              oleh {history.changedBy}
                            </p>
                          </div>
                          <p className="text-xs text-gray-500">
                            {new Date(history.createdAt).toLocaleDateString('id-ID', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <UpdateStatusForm applicationId={application.id} currentStatus={application.status} />
              <UpdatePeriodForm
                applicationId={application.id}
                currentStartDate={application.startDate.toISOString().slice(0, 10)}
                currentEndDate={application.endDate.toISOString().slice(0, 10)}
              />
              <UpdateDivisionForm
                applicationId={application.id}
                currentDivisionId={application.divisionId}
                divisions={divisions}
              />
              <GenerateDocumentForm
                applicationId={application.id}
                applicationType={application.type}
              />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
