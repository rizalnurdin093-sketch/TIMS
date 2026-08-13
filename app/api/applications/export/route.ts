import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { exportApplicationsToExcel } from '@/services/export'

export async function GET(request: NextRequest) {
  const session = await getSession()

  if (!session) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const params = request.nextUrl.searchParams
  const filters = {
    type: params.get('type') || undefined,
    status: params.get('status') || undefined,
    divisionId: params.get('divisionId') || undefined,
    search: params.get('search') || undefined,
    startDateFrom: params.get('startDateFrom') || undefined,
    startDateTo: params.get('startDateTo') || undefined,
  }

  const buffer = await exportApplicationsToExcel(filters)
  const fileName = `pengajuan_${new Date().toISOString().slice(0, 10)}.xlsx`

  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      'Content-Type':
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="${fileName}"`,
    },
  })
}
