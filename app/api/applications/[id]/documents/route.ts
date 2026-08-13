import { NextRequest, NextResponse } from 'next/server'
import JSZip from 'jszip'
import { getSession } from '@/lib/session'
import { getApplicationById } from '@/services/application'
import { getStorageAdapter } from '@/lib/storage'
import { sanitizeFileName } from '@/lib/files'

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getSession()

  if (!session) {
    return new NextResponse('Unauthorized', { status: 401 })
  }

  const { id } = await context.params
  const application = await getApplicationById(id)

  if (!application) {
    return new NextResponse('Pengajuan tidak ditemukan', { status: 404 })
  }

  if (application.documents.length === 0) {
    return new NextResponse('Tidak ada dokumen', { status: 404 })
  }

  const storage = getStorageAdapter()
  const zip = new JSZip()
  const usedNames = new Set<string>()

  for (const doc of application.documents) {
    const buffer = await storage.download(doc.storageKey)

    let fileName = sanitizeFileName(doc.originalName)
    if (usedNames.has(fileName)) {
      const dotIndex = fileName.lastIndexOf('.')
      const base = dotIndex > 0 ? fileName.slice(0, dotIndex) : fileName
      const ext = dotIndex > 0 ? fileName.slice(dotIndex) : ''
      let counter = 1
      let candidate = `${base}_${counter}${ext}`
      while (usedNames.has(candidate)) {
        counter += 1
        candidate = `${base}_${counter}${ext}`
      }
      fileName = candidate
    }
    usedNames.add(fileName)

    zip.file(fileName, buffer)
  }

  const content = await zip.generateAsync({ type: 'nodebuffer' })
  const fileName = `dokumen_${application.referenceNumber}.zip`

  return new NextResponse(new Uint8Array(content), {
    headers: {
      'Content-Type': 'application/zip',
      'Content-Disposition': `attachment; filename="${fileName}"`,
    },
  })
}
