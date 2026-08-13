import { z } from 'zod'

export const applicationTypes = ['MAGANG', 'PENELITIAN'] as const
export const applicationStatuses = [
  'PENGAJUAN_BARU',
  'MENUNGGU_PERSETUJUAN_DIVISI',
  'DISETUJUI',
  'DITOLAK',
  'SURAT_PERSETUJUAN_DITERBITKAN',
  'SURAT_PENOLAKAN_DITERBITKAN',
  'SEDANG_MAGANG',
  'SEDANG_PENELITIAN',
  'SELESAI_MAGANG',
  'SELESAI_PENELITIAN',
] as const

export const documentTypes = [
  'SURAT_PENGANTAR',
  'PROPOSAL',
  'CV',
  'SURAT_SEHAT',
] as const

export const invitationLinkTypes = ['MAGANG', 'PENELITIAN', 'BOTH'] as const

export const applicationFormSchema = z.object({
  type: z.enum(applicationTypes),
  studentName: z.string().min(1, 'Nama mahasiswa wajib diisi'),
  nim: z.string().min(1, 'NIM wajib diisi'),
  institution: z.string().min(1, 'Asal institusi wajib diisi'),
  studyProgram: z.string().min(1, 'Jurusan/program studi wajib diisi'),
  researchTitle: z.string().optional(),
  startDate: z.string().min(1, 'Tanggal mulai wajib diisi'),
  endDate: z.string().min(1, 'Tanggal selesai wajib diisi'),
  contactNumber: z.string().min(1, 'Nomor kontak wajib diisi'),
  email: z.string().email('Email tidak valid'),
}).refine(
  (data) => {
    if (data.type === 'PENELITIAN') {
      return !!data.researchTitle && data.researchTitle.length > 0
    }
    return true
  },
  {
    message: 'Judul penelitian wajib diisi untuk jenis Penelitian',
    path: ['researchTitle'],
  }
).refine(
  (data) => {
    const start = new Date(data.startDate)
    const end = new Date(data.endDate)
    return end >= start
  },
  {
    message: 'Tanggal selesai tidak boleh sebelum tanggal mulai',
    path: ['endDate'],
  }
)

export const loginSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(1, 'Password wajib diisi'),
})

export const invitationLinkSchema = z.object({
  type: z.enum(invitationLinkTypes),
  expiresAt: z.string().optional(),
  maxUses: z.number().min(1).default(1),
})

export type ApplicationFormData = z.infer<typeof applicationFormSchema>
export type LoginFormData = z.infer<typeof loginSchema>
export type InvitationLinkFormData = z.infer<typeof invitationLinkSchema>
