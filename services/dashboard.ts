import { prisma } from '@/lib/prisma'

export async function getDashboardStats() {
  const totalApplications = await prisma.application.count()

  const byType = await prisma.application.groupBy({
    by: ['type'],
    _count: true,
  })

  const byStatus = await prisma.application.groupBy({
    by: ['status'],
    _count: true,
  })

  const magang = byType.find((item) => item.type === 'MAGANG')?._count || 0
  const penelitian = byType.find((item) => item.type === 'PENELITIAN')?._count || 0

  const statusCounts = byStatus.reduce((acc, item) => {
    acc[item.status] = item._count
    return acc
  }, {} as Record<string, number>)

  const disetujui = statusCounts['DISETUJUI'] || 0
  const ditolak = statusCounts['DITOLAK'] || 0
  const menunggu = statusCounts['MENUNGGU_PERSETUJUAN_DIVISI'] || 0
  const pengajuanBaru = statusCounts['PENGAJUAN_BARU'] || 0
  const sedangMagang = statusCounts['SEDANG_MAGANG'] || 0
  const sedangPenelitian = statusCounts['SEDANG_PENELITIAN'] || 0
  const selesaiMagang = statusCounts['SELESAI_MAGANG'] || 0
  const selesaiPenelitian = statusCounts['SELESAI_PENELITIAN'] || 0

  const sedangBerjalan = sedangMagang + sedangPenelitian

  return {
    totalApplications,
    magang,
    penelitian,
    disetujui,
    ditolak,
    menunggu,
    pengajuanBaru,
    sedangBerjalan,
    sedangMagang,
    sedangPenelitian,
    selesaiMagang,
    selesaiPenelitian,
  }
}

export async function getRecentApplications(limit: number = 5) {
  const applications = await prisma.application.findMany({
    take: limit,
    orderBy: {
      createdAt: 'desc',
    },
    include: {
      division: true,
    },
  })

  return applications
}

export async function getUpcomingApplications() {
  const today = new Date()
  const futureDate = new Date()
  futureDate.setDate(today.getDate() + 14)

  const applications = await prisma.application.findMany({
    where: {
      startDate: {
        gte: today,
        lte: futureDate,
      },
      status: {
        in: ['DISETUJUI', 'SURAT_PERSETUJUAN_DITERBITKAN'],
      },
    },
    include: {
      division: true,
    },
    orderBy: {
      startDate: 'asc',
    },
  })

  return applications
}

export async function getApplicationsByDivision() {
  const byDivision = await prisma.application.groupBy({
    by: ['divisionId'],
    where: {
      divisionId: {
        not: null,
      },
      type: 'MAGANG',
    },
    _count: true,
  })

  const divisionIds = byDivision.map((item) => item.divisionId).filter(Boolean) as string[]

  const divisions = await prisma.division.findMany({
    where: {
      id: {
        in: divisionIds,
      },
    },
  })

  const result = byDivision.map((item) => {
    const division = divisions.find((d) => d.id === item.divisionId)
    return {
      divisionId: item.divisionId,
      divisionName: division?.name || 'Unknown',
      count: item._count,
    }
  })

  return result
}

export async function getApplicationsNeedingFollowUp(limit: number = 10) {
  const applications = await prisma.application.findMany({
    where: {
      status: {
        in: ['PENGAJUAN_BARU', 'MENUNGGU_PERSETUJUAN_DIVISI'],
      },
    },
    orderBy: {
      createdAt: 'asc',
    },
    take: limit,
    include: {
      division: true,
    },
  })

  return applications
}

export async function getApplicationsByInstitution() {
  const byInstitution = await prisma.application.groupBy({
    by: ['institution'],
    where: {
      type: 'MAGANG',
    },
    _count: true,
    orderBy: {
      _count: {
        institution: 'desc',
      },
    },
    take: 5,
  })

  return byInstitution.map((item) => ({
    institution: item.institution,
    count: item._count,
  }))
}
