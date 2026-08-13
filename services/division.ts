import { prisma } from '@/lib/prisma'

export async function getDivisions() {
  const divisions = await prisma.division.findMany({
    orderBy: [{ isActive: 'desc' }, { name: 'asc' }],
    include: {
      _count: {
        select: { applications: true },
      },
    },
  })

  return divisions
}

export async function createDivision(name: string) {
  return prisma.division.create({
    data: { name: name.trim(), isActive: true },
  })
}

export async function updateDivision(
  id: string,
  name: string,
  isActive: boolean
) {
  return prisma.division.update({
    where: { id },
    data: { name: name.trim(), isActive },
  })
}
