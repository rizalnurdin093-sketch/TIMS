import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/session'
import { getStorageAdapter } from '@/lib/storage'

interface RouteContext {
  params: Promise<{
    path: string[]
  }>
}

export async function GET(request: NextRequest, context: RouteContext) {
  const session = await getSession()

  if (!session) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const { path } = await context.params
  const storageKey = path.join('/')

  try {
    const storage = getStorageAdapter()
    const fileBuffer = await storage.download(storageKey)

    return new NextResponse(new Uint8Array(fileBuffer), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `inline; filename="document.pdf"`,
      },
    })
  } catch {
    return new NextResponse('File not found', { status: 404 })
  }
}
