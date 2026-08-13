import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/prisma'

export interface ApplicationFilters {
  type?: string
  status?: string
  divisionId?: string
  search?: string
  startDateFrom?: string
  startDateTo?: string
}

export async function getApplications(
  filters: ApplicationFilters = {},
  page: number = 1,
  limit: number = 10
) {
  const skip = (page - 1) * limit

  const where: Prisma.ApplicationWhereInput = {}

  if (filters.type) {
    where.type = filters.type
  }

  if (filters.status) {
    where.status = filters.status
  }

  if (filters.divisionId) {
    where.divisionId = filters.divisionId
  }

  if (filters.search) {
    where.OR = [
      { studentName: { contains: filters.search, mode: 'insensitive' } },
      { nim: { contains: filters.search, mode: 'insensitive' } },
      { institution: { contains: filters.search, mode: 'insensitive' } },
      { referenceNumber: { contains: filters.search, mode: 'insensitive' } },
      { email: { contains: filters.search, mode: 'insensitive' } },
    ]
  }

  const dateFilter: Prisma.DateTimeFilter = {}

  if (filters.startDateFrom) {
    dateFilter.gte = new Date(`${filters.startDateFrom}T00:00:00.000`)
  }

  if (filters.startDateTo) {
    dateFilter.lte = new Date(`${filters.startDateTo}T23:59:59.999`)
  }

  if (Object.keys(dateFilter).length > 0) {
    where.startDate = dateFilter
  }

  const [applications, total] = await Promise.all([
    prisma.application.findMany({
      where,
      include: {
        division: true,
        _count: {
          select: {
            documents: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      skip,
      take: limit,
    }),
    prisma.application.count({ where }),
  ])

  return {
    applications,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  }
}

export async function getApplicationById(id: string) {
  const application = await prisma.application.findUnique({
    where: { id },
    include: {
      division: true,
      documents: true,
      statusHistory: {
        orderBy: {
          createdAt: 'desc',
        },
      },
    },
  })

  return application
}
