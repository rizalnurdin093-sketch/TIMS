import { requireAuth } from '@/lib/session'
import { redirect } from 'next/navigation'
import { getApplications } from '@/services/application'
import { prisma } from '@/lib/prisma'
import Link from 'next/link'

interface PageProps {
  searchParams: Promise<{
    page?: string
    type?: string
    status?: string
    divisionId?: string
    search?: string
    startDateFrom?: string
    startDateTo?: string
  }>
}

export default async function ApplicationsPage({ searchParams }: PageProps) {
  await requireAuth().catch(() => {
    redirect('/admin/login')
  })

  const params = await searchParams
  const page = parseInt(params.page || '1')
  const filters = {
    type: params.type,
    status: params.status,
    divisionId: params.divisionId,
    search: params.search,
    startDateFrom: params.startDateFrom,
    startDateTo: params.startDateTo,
  }

  const { applications, total, totalPages } = await getApplications(filters, page, 10)
  const divisions = await prisma.division.findMany({
    where: { isActive: true },
    orderBy: { name: 'asc' },
  })

  const queryParams = new URLSearchParams()

  Object.entries(filters).forEach(([key, value]) => {
    if (value) {
      queryParams.set(key, value)
    }
  })

  const applicationTypes = ['MAGANG', 'PENELITIAN']
  const applicationStatuses = [
    'PENGAJUAN_BARU',
    'MENUNGGU_PERSETUJUAN_DIVISI',
    'DISETUJUI',
    'DITOLAK',
    'SEDANG_MAGANG',
    'SEDANG_PENELITIAN',
    'SELESAI_MAGANG',
    'SELESAI_PENELITIAN',
  ]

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
                className="text-sm font-medium text-blue-600"
              >
                Pengajuan
              </Link>
              <Link
                href="/admin/invitations"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Tautan Undangan
              </Link>
              <Link
                href="/admin/divisions"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Divisi
              </Link>
              <Link
                href="/admin/notifications"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Notifikasi
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Daftar Pengajuan</h2>
            <p className="mt-1 text-sm text-gray-600">
              Total {total} pengajuan ditemukan
            </p>
          </div>

          <div className="bg-white shadow rounded-lg p-6 mb-6">
            <form method="get" className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Cari
                  </label>
                  <input
                    type="text"
                    name="search"
                    defaultValue={params.search}
                    placeholder="Nama, NIM, Institusi, No. Ref"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Jenis
                  </label>
                  <select
                    name="type"
                    defaultValue={params.type}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Semua</option>
                    {applicationTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Status
                  </label>
                  <select
                    name="status"
                    defaultValue={params.status}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Semua</option>
                    {applicationStatuses.map((status) => (
                      <option key={status} value={status}>
                        {status.replace(/_/g, ' ')}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Divisi
                  </label>
                  <select
                    name="divisionId"
                    defaultValue={params.divisionId}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Semua</option>
                    {divisions.map((division) => (
                      <option key={division.id} value={division.id}>
                        {division.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tanggal Mulai Dari
                  </label>
                  <input
                    type="date"
                    name="startDateFrom"
                    defaultValue={params.startDateFrom}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Tanggal Mulai Sampai
                  </label>
                  <input
                    type="date"
                    name="startDateTo"
                    defaultValue={params.startDateTo}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Link
                  href="/admin/applications"
                  className="px-4 py-2 text-sm text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Reset
                </Link>
                <a
                  href={`/api/applications/export?${queryParams.toString()}`}
                  className="px-4 py-2 text-sm text-white bg-green-600 rounded-md hover:bg-green-700"
                >
                  Export Excel
                </a>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700"
                >
                  Filter
                </button>
              </div>
            </form>
          </div>

          <div className="bg-white shadow rounded-lg overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    No. Referensi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Nama
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Institusi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Jenis
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Divisi
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {applications.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-8 text-center text-gray-500">
                      Tidak ada pengajuan ditemukan
                    </td>
                  </tr>
                ) : (
                  applications.map((app) => (
                    <tr key={app.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {app.referenceNumber}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">
                          {app.studentName}
                        </div>
                        <div className="text-sm text-gray-500">{app.nim}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {app.institution}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-block px-2 py-1 text-xs rounded bg-blue-100 text-blue-800">
                          {app.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-block px-2 py-1 text-xs rounded ${
                            app.status === 'PENGAJUAN_BARU'
                              ? 'bg-blue-100 text-blue-800'
                              : app.status === 'DISETUJUI'
                              ? 'bg-green-100 text-green-800'
                              : app.status === 'DITOLAK'
                              ? 'bg-red-100 text-red-800'
                              : app.status === 'MENUNGGU_PERSETUJUAN_DIVISI'
                              ? 'bg-yellow-100 text-yellow-800'
                              : app.status.startsWith('SEDANG')
                              ? 'bg-purple-100 text-purple-800'
                              : app.status.startsWith('SELESAI')
                              ? 'bg-green-100 text-green-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {app.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {app.division?.name || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm">
                        <Link
                          href={`/admin/applications/${app.id}`}
                          className="inline-block px-3 py-1 text-sm text-white bg-blue-600 rounded-md hover:bg-blue-700"
                        >
                          Detail
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="mt-6 flex justify-center space-x-2">
              {page > 1 && (
                <Link
                  href={`/admin/applications?page=${page - 1}&${queryParams.toString()}`}
                  className="px-4 py-2 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Sebelumnya
                </Link>
              )}

              <span className="px-4 py-2 text-sm text-gray-700">
                Halaman {page} dari {totalPages}
              </span>

              {page < totalPages && (
                <Link
                  href={`/admin/applications?page=${page + 1}&${queryParams.toString()}`}
                  className="px-4 py-2 text-sm bg-white border border-gray-300 rounded-md hover:bg-gray-50"
                >
                  Selanjutnya
                </Link>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
