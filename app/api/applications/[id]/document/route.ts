import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { getApplicationById } from '@/services/application'
import {
  availableTemplates,
  generateDocument,
} from '@/services/document-generator'

export async function GET(request: NextRequest, context: { params: Promise<{ id: string }> }) {
  const session = await getSession()

  if (!session) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const { id } = await context.params
  const templateType = request.nextUrl.searchParams.get('template') || ''

  const isValidTemplate = availableTemplates.some((t) => t.type === templateType)

  if (!isValidTemplate) {
    return new NextResponse('Template tidak valid', { status: 400 })
  }

  const application = await getApplicationById(id)

  if (!application) {
    return new NextResponse('Pengajuan tidak ditemukan', { status: 404 })
  }

  const buffer = await generateDocument(templateType, {
    referenceNumber: application.referenceNumber,
    studentName: application.studentName,
    nim: application.nim,
    institution: application.institution,
    studyProgram: application.studyProgram,
    startDate: application.startDate.toISOString(),
    endDate: application.endDate.toISOString(),
    divisionName: application.division?.name,
    researchTitle: application.researchTitle || undefined,
    type: application.type,
  })

  const fileName = `${templateType}_${application.referenceNumber}.docx`

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      'Content-Type':
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': `attachment; filename="${fileName}"`,
    },
  })
}
