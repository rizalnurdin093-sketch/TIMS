'use server'

import { revalidatePath } from 'next/cache'
import { prisma } from '@/lib/prisma'
import { requireAuth } from '@/lib/session'
import { createDivision, updateDivision } from '@/services/division'

export interface CreateDivisionState {
  success?: boolean
  error?: string
}

export async function createDivisionAction(
  prevState: CreateDivisionState,
  formData: FormData
): Promise<CreateDivisionState> {
  void prevState

  await requireAuth()

  const name = (formData.get('name') as string) || ''

  if (!name.trim()) {
    return { error: 'Nama divisi wajib diisi' }
  }

  const existing = await prisma.division.findUnique({
    where: { name: name.trim() },
  })

  if (existing) {
    return { error: 'Nama divisi sudah digunakan' }
  }

  try {
    await createDivision(name)
    revalidatePath('/admin/divisions')
    return { success: true }
  } catch (error) {
    console.error('Create division error:', error)
    return { error: 'Terjadi kesalahan saat membuat divisi' }
  }
}

export async function updateDivisionAction(id: string, formData: FormData) {
  await requireAuth()

  const name = (formData.get('name') as string) || ''
  const isActiveRaw = formData.get('isActive') as string
  const isActive = isActiveRaw === 'true'

  if (!name.trim()) {
    return
  }

  await updateDivision(id, name, isActive)
  revalidatePath('/admin/divisions')
}

export async function toggleDivisionAction(id: string) {
  await requireAuth()

  const division = await prisma.division.findUnique({ where: { id } })

  if (!division) {
    return
  }

  await updateDivision(id, division.name, !division.isActive)
  revalidatePath('/admin/divisions')
}
