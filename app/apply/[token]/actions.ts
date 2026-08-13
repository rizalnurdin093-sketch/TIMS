'use server'

import { prisma } from '@/lib/prisma'
import { applicationFormSchema } from '@/lib/validations'
import { generateReferenceNumber } from '@/lib/utils'
import { validateInvitationToken, incrementTokenUsage } from '@/services/invitation'
import { getStorageAdapter } from '@/lib/storage'
import { sanitizeFileName, validatePdfFile } from '@/lib/files'

export async function submitApplicationAction(
  token: string,
  prevState: { success?: boolean; referenceNumber?: string; error?: string } | null,
  formData: FormData
) {
  void prevState

  const validation = validateInvitationToken(token)
  
  if (!(await validation).valid) {
    return { error: (await validation).error }
  }

  const invitation = (await validation).invitation!

  const data = {
    type: formData.get('type') as string,
    studentName: formData.get('studentName') as string,
    nim: formData.get('nim') as string,
    institution: formData.get('institution') as string,
    studyProgram: formData.get('studyProgram') as string,
    researchTitle: formData.get('researchTitle') as string || undefined,
    startDate: formData.get('startDate') as string,
    endDate: formData.get('endDate') as string,
    contactNumber: formData.get('contactNumber') as string,
    email: formData.get('email') as string,
  }

  const validationResult = applicationFormSchema.safeParse(data)

  if (!validationResult.success) {
    return {
      error: validationResult.error.issues[0].message,
    }
  }

  const requiredFiles = [
    { key: 'suratPengantar', type: 'SURAT_PENGANTAR', label: 'Surat pengantar' },
    { key: 'proposal', type: 'PROPOSAL', label: 'Proposal' },
    { key: 'cv', type: 'CV', label: 'CV' },
  ]

  const optionalFiles = [
    { key: 'suratSehat', type: 'SURAT_SEHAT', label: 'Surat keterangan sehat' },
  ]

  const filesToUpload: Array<{ file: File; type: string; label: string }> = []

  for (const item of requiredFiles) {
    const file = formData.get(item.key) as File
    const error = validatePdfFile(file, item.label)

    if (error) {
      return { error }
    }

    filesToUpload.push({ file, type: item.type, label: item.label })
  }

  for (const item of optionalFiles) {
    const file = formData.get(item.key) as File

    if (file && file.size > 0) {
      const error = validatePdfFile(file, item.label)

      if (error) {
        return { error }
      }

      filesToUpload.push({ file, type: item.type, label: item.label })
    }
  }

  try {
    const referenceNumber = generateReferenceNumber()
    const application = await prisma.application.create({
      data: {
        referenceNumber,
        type: validationResult.data.type,
        studentName: validationResult.data.studentName,
        nim: validationResult.data.nim,
        institution: validationResult.data.institution,
        studyProgram: validationResult.data.studyProgram,
        researchTitle: validationResult.data.researchTitle,
        startDate: new Date(validationResult.data.startDate),
        endDate: new Date(validationResult.data.endDate),
        contactNumber: validationResult.data.contactNumber,
        email: validationResult.data.email,
        status: 'PENGAJUAN_BARU',
        invitationLinkId: invitation.id,
      },
    })

    const storage = getStorageAdapter()
    const folderName = `${validationResult.data.type}/${referenceNumber} - ${validationResult.data.studentName.replace(/[^a-zA-Z0-9 ]/g, '')}`

    for (const item of filesToUpload) {
      const buffer = Buffer.from(await item.file.arrayBuffer())
      const sanitizedName = `${item.type}-${sanitizeFileName(item.file.name)}`
      const storageKey = await storage.upload(buffer, sanitizedName, folderName)

      await prisma.document.create({
        data: {
          applicationId: application.id,
          documentType: item.type,
          originalName: item.file.name,
          storageKey,
          mimeType: item.file.type,
          fileSize: item.file.size,
        },
      })
    }

    await incrementTokenUsage(invitation.id)

    return {
      success: true,
      referenceNumber: application.referenceNumber,
    }
  } catch (error) {
    console.error('Submit application error:', error)
    return {
      error: 'Terjadi kesalahan saat menyimpan data. Silakan coba lagi.',
    }
  }
}
