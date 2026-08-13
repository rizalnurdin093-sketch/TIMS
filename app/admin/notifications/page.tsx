import { requireAuth } from '@/lib/session'
import { redirect } from 'next/navigation'
import {
  getApplicationsNeedingFollowUp,
  getUpcomingApplications,
} from '@/services/dashboard'
import Link from 'next/link'

function formatDate(date: Date) {
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default async function NotificationsPage() {
  await requireAuth().catch(() => {
    redirect('/admin/login')
  })

  const followUpApplications = await getApplicationsNeedingFollowUp(50)
  const upcomingApplications = await getUpcomingApplications()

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
                className="text-sm font-medium text-blue-600"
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
            <h2 className="text-2xl font-bold text-gray-900">Notifikasi</h2>
            <p className="mt-1 text-sm text-gray-600">
              Pengajuan yang memerlukan tindak lanjut dan peserta yang akan mulai dalam 14 hari
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h3 className="text-lg font-medium text-red-900 mb-3">
                Perlu Ditindaklanjuti ({followUpApplications.length})
              </h3>
              {followUpApplications.length === 0 ? (
                <p className="text-sm text-gray-500">Tidak ada pengajuan yang perlu ditindaklanjuti.</p>
              ) : (
                <div className="space-y-3">
                  {followUpApplications.map((app) => (
                    <Link
                      key={app.id}
                      href={`/admin/applications/${app.id}`}
                      className="flex items-center justify-between bg-white rounded-lg p-4 border border-red-300 hover:border-red-400 hover:shadow"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{app.studentName}</p>
                        <p className="text-sm text-gray-600">
                          {app.institution} - {app.referenceNumber}
                        </p>
                      </div>
                      <span
                        className={`inline-block px-2 py-1 text-xs rounded ${
                          app.status === 'PENGAJUAN_BARU'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {app.status.replace(/_/g, ' ')}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            <section>
              <h3 className="text-lg font-medium text-yellow-900 mb-3">
                Akan Mulai dalam 14 Hari ({upcomingApplications.length})
              </h3>
              {upcomingApplications.length === 0 ? (
                <p className="text-sm text-gray-500">Tidak ada peserta yang dijadwalkan mulai dalam 14 hari.</p>
              ) : (
                <div className="space-y-3">
                  {upcomingApplications.map((app) => (
                    <Link
                      key={app.id}
                      href={`/admin/applications/${app.id}`}
                      className="block bg-white rounded-lg p-4 border border-yellow-300 hover:border-yellow-400 hover:shadow"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-gray-900">{app.studentName}</p>
                          <p className="text-sm text-gray-600">
                            {app.institution} - {app.studyProgram}
                          </p>
                          <p className="text-sm text-gray-600">
                            Divisi: {app.division?.name || '-'}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-yellow-700">
                            Mulai: {formatDate(app.startDate)}
                          </p>
                          <span className="inline-block mt-1 px-2 py-1 text-xs bg-yellow-200 text-yellow-800 rounded">
                            {app.type}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      </main>
    </div>
  )
}
