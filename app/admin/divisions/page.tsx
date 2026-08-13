import { requireAuth } from '@/lib/session'
import { redirect } from 'next/navigation'
import { getDivisions } from '@/services/division'
import { toggleDivisionAction, updateDivisionAction } from './actions'
import CreateDivisionForm from './CreateDivisionForm'
import Link from 'next/link'

export default async function DivisionsPage() {
  await requireAuth().catch(() => {
    redirect('/admin/login')
  })

  const divisions = await getDivisions()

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
              <Link
                href="/admin/invitations"
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Tautan Undangan
              </Link>
              <Link
                href="/admin/divisions"
                className="text-sm font-medium text-blue-600"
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
            <h2 className="text-2xl font-bold text-gray-900">Manajemen Divisi</h2>
            <p className="mt-1 text-sm text-gray-600">
              Kelola master data divisi penempatan magang & penelitian
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-white shadow rounded-lg overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Nama Divisi
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Pengajuan
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {divisions.length === 0 ? (
                      <tr>
                        <td
                          colSpan={4}
                          className="px-6 py-8 text-center text-gray-500"
                        >
                          Belum ada divisi
                        </td>
                      </tr>
                    ) : (
                      divisions.map((division) => (
                        <tr key={division.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <form
                              action={updateDivisionAction.bind(null, division.id)}
                              className="flex items-center space-x-2"
                            >
                              <input
                                type="text"
                                name="name"
                                defaultValue={division.name}
                                required
                                className="flex-1 px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                              />
                              <input
                                type="hidden"
                                name="isActive"
                                value={division.isActive ? 'true' : 'false'}
                              />
                              <button
                                type="submit"
                                className="px-2 py-1 text-xs text-white bg-blue-600 rounded hover:bg-blue-700"
                              >
                                Simpan
                              </button>
                            </form>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {division._count.applications}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`inline-block px-2 py-1 text-xs rounded ${
                                division.isActive
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {division.isActive ? 'AKTIF' : 'NONAKTIF'}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <form
                              action={toggleDivisionAction.bind(null, division.id)}
                            >
                              <button
                                type="submit"
                                className="text-red-600 hover:text-red-900"
                              >
                                {division.isActive ? 'Nonaktifkan' : 'Aktifkan'}
                              </button>
                            </form>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <CreateDivisionForm />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
