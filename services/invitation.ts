import { prisma } from '@/lib/prisma'
import { generateToken } from '@/lib/utils'

export async function validateInvitationToken(token: string) {
  const invitation = await prisma.invitationLink.findUnique({
    where: { token },
  })

  if (!invitation) {
    return { valid: false, error: 'Token tidak ditemukan' }
  }

  if (!invitation.isActive) {
    return { valid: false, error: 'Token sudah tidak aktif' }
  }

  if (invitation.expiresAt && new Date(invitation.expiresAt) < new Date()) {
    return { valid: false, error: 'Token sudah kadaluarsa' }
  }

  if (invitation.usedCount >= invitation.maxUses) {
    return { valid: false, error: 'Token sudah mencapai batas penggunaan' }
  }

  return { valid: true, invitation }
}

export async function incrementTokenUsage(tokenId: string) {
  await prisma.invitationLink.update({
    where: { id: tokenId },
    data: {
      usedCount: {
        increment: 1,
      },
    },
  })
}

export async function getInvitationLinks() {
  const invitationLinks = await prisma.invitationLink.findMany({
    orderBy: {
      createdAt: 'desc',
    },
  })

  return invitationLinks
}

export async function createInvitationLink(
  type: string,
  maxUses: number,
  expiresAt?: string
) {
  const token = generateToken()

  const data: {
    token: string
    type: string
    maxUses: number
    expiresAt?: Date
  } = {
    token,
    type,
    maxUses,
  }

  if (expiresAt) {
    data.expiresAt = new Date(expiresAt)
  }

  const invitationLink = await prisma.invitationLink.create({ data })

  return invitationLink
}

export async function deactivateInvitationLink(id: string) {
  await prisma.invitationLink.update({
    where: { id },
    data: { isActive: false },
  })
}
