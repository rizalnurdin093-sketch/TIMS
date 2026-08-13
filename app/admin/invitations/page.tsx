import { requireAuth } from '@/lib/session'
import { redirect } from 'next/navigation'
import { getInvitationLinks } from '@/services/invitation'
import { deactivateInvitationAction } from './actions'
import CreateInvitationForm from './CreateInvitationForm'
import Link from 'next/link'

function formatDate(date: Date | null) {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default async function InvitationsPage() {
  await requireAuth().catch(() => {
    redirect('/admin/login')
  })

  const invitationLinks = await getInvitationLinks()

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
                className="text-sm font-medium text-blue-600"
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
            <h2 className="text-2xl font-bold text-gray-900">Tautan Undangan</h2>
            <p className="mt-1 text-sm text-gray-600">
              Kelola token untuk akses form pengajuan magang & penelitian
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <div className="bg-white shadow rounded-lg overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Token
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Jenis
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Penggunaan
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Berlaku Hingga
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
                    {invitationLinks.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-6 py-8 text-center text-gray-500"
                        >
                          Belum ada tautan undangan
                        </td>
                      </tr>
                    ) : (
                      invitationLinks.map((link) => {
                        const isExpired =
                          link.expiresAt &&
                          new Date(link.expiresAt) < new Date()
                        const isMaxReached = link.usedCount >= link.maxUses
                        const isUsable = link.isActive && !isExpired && !isMaxReached

                        return (
                          <tr key={link.id} className="hover:bg-gray-50">
                            <td className="px-6 py-4 whitespace-nowrap">
                              <code className="text-xs text-gray-700">
                                {link.token.slice(0, 16)}...
                              </code>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                              {link.type}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {link.usedCount} / {link.maxUses}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                              {formatDate(link.expiresAt)}
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span
                                className={`inline-block px-2 py-1 text-xs rounded ${
                                  isUsable
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-red-100 text-red-800'
                                }`}
                              >
                                {link.isActive
                                  ? isExpired
                                    ? 'KADALUARSA'
                                    : isMaxReached
                                    ? 'HABIS KUOTA'
                                    : 'AKTIF'
                                  : 'NONAKTIF'}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                              {link.isActive ? (
                                <form
                                  action={deactivateInvitationAction.bind(
                                    null,
                                    link.id
                                  )}
                                >
                                  <button
                                    type="submit"
                                    className="text-red-600 hover:text-red-900"
                                  >
                                    Nonaktifkan
                                  </button>
                                </form>
                              ) : (
                                <span className="text-gray-400">-</span>
                              )}
                            </td>
                          </tr>
                        )
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <CreateInvitationForm />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
