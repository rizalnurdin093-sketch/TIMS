'use server'

import { revalidatePath } from 'next/cache'
import { requireAuth } from '@/lib/session'
import { invitationLinkSchema } from '@/lib/validations'
import {
  createInvitationLink,
  deactivateInvitationLink,
} from '@/services/invitation'

export interface CreateInvitationState {
  success?: boolean
  token?: string
  error?: string
}

export async function createInvitationAction(
  prevState: CreateInvitationState,
  formData: FormData
): Promise<CreateInvitationState> {
  void prevState

  await requireAuth()

  const type = formData.get('type') as string
  const maxUsesRaw = formData.get('maxUses') as string
  const expiresAt = (formData.get('expiresAt') as string) || undefined

  const parsed = invitationLinkSchema.safeParse({
    type,
    maxUses: maxUsesRaw ? parseInt(maxUsesRaw, 10) : 1,
    expiresAt,
  })

  if (!parsed.success) {
    return {
      error: parsed.error.issues[0].message,
    }
  }

  try {
    const invitationLink = await createInvitationLink(
      parsed.data.type,
      parsed.data.maxUses,
      parsed.data.expiresAt
    )

    revalidatePath('/admin/invitations')

    return {
      success: true,
      token: invitationLink.token,
    }
  } catch (error) {
    console.error('Create invitation error:', error)
    return {
      error: 'Terjadi kesalahan saat membuat tautan undangan',
    }
  }
}

export async function deactivateInvitationAction(id: string) {
  await requireAuth()

  await deactivateInvitationLink(id)

  revalidatePath('/admin/invitations')
}
