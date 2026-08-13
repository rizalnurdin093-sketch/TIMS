import { requireAuth } from '@/lib/session'
import { redirect } from 'next/navigation'
import { logoutAction } from './actions'
import Link from 'next/link'
import {
  getDashboardStats,
  getRecentApplications,
  getApplicationsByDivision,
  getApplicationsByInstitution,
} from '@/services/dashboard'
import DivisionPlacementCard from './DivisionPlacementCard'

export default async function AdminDashboardPage() {
  const session = await requireAuth().catch(() => {
    redirect('/admin/login')
  })

  const stats = await getDashboardStats()
  const recentApplications = await getRecentApplications(5)
  const divisionStats = await getApplicationsByDivision()
  const institutionStats = await getApplicationsByInstitution()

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
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">{session.name}</span>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm text-red-600 hover:text-red-800"
                >
                  Logout
                </button>
              </form>
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Dashboard Admin HC</h2>
            <p className="mt-1 text-sm text-gray-600">Selamat datang, {session.name}</p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 text-xl">📋</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Total Pengajuan
                      </dt>
                      <dd className="text-2xl font-semibold text-gray-900">
                        {stats.totalApplications}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                      <span className="text-green-600 text-xl">✅</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Disetujui
                      </dt>
                      <dd className="text-2xl font-semibold text-gray-900">
                        {stats.disetujui}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                      <span className="text-yellow-600 text-xl">⏳</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Menunggu
                      </dt>
                      <dd className="text-2xl font-semibold text-gray-900">
                        {stats.menunggu}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                      <span className="text-purple-600 text-xl">👥</span>
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Sedang Berjalan
                      </dt>
                      <dd className="text-2xl font-semibold text-gray-900">
                        {stats.sedangBerjalan}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 mb-8">
            <div className="bg-white shadow rounded-lg">
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Statistik Jenis Pengajuan
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Magang</span>
                    <span className="text-sm font-semibold text-gray-900">{stats.magang}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Penelitian</span>
                    <span className="text-sm font-semibold text-gray-900">{stats.penelitian}</span>
                  </div>
                  <div className="pt-3 border-t border-gray-200">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">Pengajuan Baru</span>
                      <span className="text-sm font-semibold text-blue-600">
                        {stats.pengajuanBaru}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Ditolak</span>
                    <span className="text-sm font-semibold text-red-600">{stats.ditolak}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Selesai Magang</span>
                    <span className="text-sm font-semibold text-green-600">
                      {stats.selesaiMagang}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Selesai Penelitian</span>
                    <span className="text-sm font-semibold text-green-600">
                      {stats.selesaiPenelitian}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <DivisionPlacementCard divisionStats={divisionStats} />
          </div>


          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="bg-white shadow rounded-lg">
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Statistik Jenis Pengajuan
                </h3>
                {recentApplications.length > 0 ? (
                  <div className="space-y-3">
                      {recentApplications.map((app) => (
                        <Link
                          key={app.id}
                          href={`/admin/applications/${app.id}`}
                          className="block border-b border-gray-200 pb-3 last:border-0 hover:text-blue-600"
                        >
                          <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <p className="font-medium text-gray-900">{app.studentName}</p>
                            <p className="text-sm text-gray-600">{app.institution}</p>
                            <p className="text-xs text-gray-500 mt-1">
                              {app.referenceNumber}
                            </p>
                          </div>
                          <div className="ml-4">
                            <span
                              className={`inline-block px-2 py-1 text-xs rounded ${
                                app.status === 'PENGAJUAN_BARU'
                                  ? 'bg-blue-100 text-blue-800'
                                  : app.status === 'DISETUJUI'
                                  ? 'bg-green-100 text-green-800'
                                  : app.status === 'MENUNGGU_PERSETUJUAN_DIVISI'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}
                            >
                              {app.status.replace(/_/g, ' ')}
                            </span>
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">Belum ada pengajuan</p>
                )}
              </div>
            </div>

            <div className="bg-white shadow rounded-lg">
              <div className="p-6">
                <h3 className="text-lg font-medium text-gray-900 mb-4">
                  Top 5 Institusi/Universitas
                </h3>
                {institutionStats.length > 0 ? (
                  <div className="space-y-3">
                    {institutionStats.map((item, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">{item.institution}</span>
                        <span className="inline-block px-3 py-1 text-sm font-semibold bg-blue-100 text-blue-800 rounded">
                          {item.count}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500">Belum ada data institusi</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
