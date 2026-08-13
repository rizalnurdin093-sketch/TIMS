import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'
import * as XLSX from 'xlsx'

export async function exportApplicationsToExcel(filters?: {
  type?: string
  status?: string
  divisionId?: string
  search?: string
  startDateFrom?: string
  startDateTo?: string
}) {
  const where: Prisma.ApplicationWhereInput = {
    ...(filters?.type && { type: filters.type }),
    ...(filters?.status && { status: filters.status }),
    ...(filters?.divisionId && { divisionId: filters.divisionId }),
    ...(filters?.search && {
      OR: [
        { studentName: { contains: filters.search, mode: 'insensitive' } },
        { nim: { contains: filters.search, mode: 'insensitive' } },
        { institution: { contains: filters.search, mode: 'insensitive' } },
        { referenceNumber: { contains: filters.search, mode: 'insensitive' } },
        { email: { contains: filters.search, mode: 'insensitive' } },
      ],
    }),
  }

  const dateFilter: Prisma.DateTimeFilter = {}

  if (filters?.startDateFrom) {
    dateFilter.gte = new Date(`${filters.startDateFrom}T00:00:00.000`)
  }

  if (filters?.startDateTo) {
    dateFilter.lte = new Date(`${filters.startDateTo}T23:59:59.999`)
  }

  if (Object.keys(dateFilter).length > 0) {
    where.startDate = dateFilter
  }

  const applications = await prisma.application.findMany({
    where,
    include: {
      division: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  })

  const data = applications.map((app) => ({
    'Nomor Referensi': app.referenceNumber,
    'Jenis Pengajuan': app.type,
    'Nama Mahasiswa': app.studentName,
    'NIM': app.nim,
    'Institusi': app.institution,
    'Jurusan/Prodi': app.studyProgram,
    'Judul Penelitian': app.researchTitle || '-',
    'Tanggal Mulai': new Date(app.startDate).toLocaleDateString('id-ID'),
    'Tanggal Selesai': new Date(app.endDate).toLocaleDateString('id-ID'),
    'Divisi Penempatan': app.division?.name || '-',
    'Status': app.status,
    'Kontak': app.contactNumber,
    'Email': app.email,
  }))

  const worksheet = XLSX.utils.json_to_sheet(data)
  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Pengajuan')

  const buffer = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' })
  return buffer
}
