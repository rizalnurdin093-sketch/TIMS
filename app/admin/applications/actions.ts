'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/session'

export async function updateApplicationStatus(
  applicationId: string,
  newStatus: string,
  notes?: string
) {
  const session = await requireAuth()

  const application = await prisma.application.findUnique({
    where: { id: applicationId },
  })

  if (!application) {
    return { error: 'Pengajuan tidak ditemukan' }
  }

  await prisma.$transaction([
    prisma.application.update({
      where: { id: applicationId },
      data: { status: newStatus },
    }),
    prisma.statusHistory.create({
      data: {
        applicationId,
        previousStatus: application.status,
        newStatus,
        notes: notes || null,
        changedBy: session.name,
      },
    }),
    prisma.auditLog.create({
      data: {
        applicationId,
        adminId: session.adminId,
        action: 'STATUS_CHANGE',
        entityType: 'APPLICATION',
        entityId: applicationId,
        details: JSON.stringify({
          from: application.status,
          to: newStatus,
          notes,
        }),
      },
    }),
  ])

  revalidatePath('/admin/applications')
  revalidatePath(`/admin/applications/${applicationId}`)

  return { success: true }
}

export async function updateApplicationDivision(
  applicationId: string,
  divisionId: string | null
) {
  const session = await requireAuth()

  await prisma.$transaction([
    prisma.application.update({
      where: { id: applicationId },
      data: { divisionId },
    }),
    prisma.auditLog.create({
      data: {
        applicationId,
        adminId: session.adminId,
        action: 'UPDATE',
        entityType: 'APPLICATION',
        entityId: applicationId,
        details: JSON.stringify({
          field: 'divisionId',
          value: divisionId,
        }),
      },
    }),
  ])

  revalidatePath('/admin/applications')
  revalidatePath(`/admin/applications/${applicationId}`)

  return { success: true }
}

export async function updateApplicationDates(
  applicationId: string,
  startDate: string,
  endDate: string
) {
  const session = await requireAuth()

  const start = new Date(startDate)
  const end = new Date(endDate)

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) {
    return { error: 'Tanggal tidak valid' }
  }

  if (end < start) {
    return { error: 'Tanggal selesai tidak boleh sebelum tanggal mulai' }
  }

  await prisma.$transaction([
    prisma.application.update({
      where: { id: applicationId },
      data: { startDate: start, endDate: end },
    }),
    prisma.auditLog.create({
      data: {
        applicationId,
        adminId: session.adminId,
        action: 'UPDATE',
        entityType: 'APPLICATION',
        entityId: applicationId,
        details: JSON.stringify({
          field: 'dates',
          startDate,
          endDate,
        }),
      },
    }),
  ])

  revalidatePath('/admin/applications')
  revalidatePath(`/admin/applications/${applicationId}`)

  return { success: true }
}
