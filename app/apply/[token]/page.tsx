import { notFound } from 'next/navigation'
import { validateInvitationToken } from '@/services/invitation'
import ApplicationForm from './ApplicationForm'

interface PageProps {
  params: Promise<{
    token: string
  }>
}

export default async function ApplyPage({ params }: PageProps) {
  const { token } = await params
  const validation = await validateInvitationToken(token)

  if (!validation.valid) {
    notFound()
  }

  const invitation = validation.invitation!

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Form Pengajuan {invitation.type === 'BOTH' ? 'Magang / Penelitian' : invitation.type}
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            PT Timah - Sistem Manajemen Magang dan Penelitian
          </p>
          <p className="mt-4 text-sm text-gray-500">
            Silakan lengkapi formulir di bawah ini dengan data yang benar
          </p>
        </div>

        <ApplicationForm token={token} allowedType={invitation.type} />
      </div>
    </div>
  )
}
